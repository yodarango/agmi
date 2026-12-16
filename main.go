package main

import (
	"bytes"
	"html/template"
	"log"
	"net/http"
	"os"
	"strings"
	"time"
)

const siteURL = "https://amazing-grace-ministries.com"

const socialMetadata = `<!-- social metadata start -->
    <title>{{.Title}} | Amazing Grace Ministries</title>
    <meta name="description" content="{{.Description}}" />
    <link rel="canonical" href="{{.URL}}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Amazing Grace Ministries" />
    <meta property="og:title" content="{{.Title}}" />
    <meta property="og:description" content="{{.Description}}" />
    <meta property="og:url" content="{{.URL}}" />
    <meta property="og:image" content="https://amazing-grace-ministries.com/static/images/logo-social.png" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="960" />
    <meta property="og:image:height" content="960" />
    <meta property="og:image:alt" content="Amazing Grace Ministries logo" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="{{.Title}}" />
    <meta name="twitter:description" content="{{.Description}}" />
    <meta name="twitter:image" content="https://amazing-grace-ministries.com/static/images/logo-social.png" />
    <meta name="twitter:image:alt" content="Amazing Grace Ministries logo" />
    <!-- social metadata end -->`

type pageMetadata struct {
	Title       string
	Description string
	URL         string
}

func main() {
	const directory = "dist"
	info, err := os.Stat(directory + "/index.html")
	if err != nil {
		log.Fatal("frontend build not found; run npm install and npm run build first")
	}
	index, err := os.ReadFile(directory + "/index.html")
	if err != nil {
		log.Fatal(err)
	}
	const startMarker = "<!-- social metadata start -->"
	const endMarker = "<!-- social metadata end -->"
	start, end := strings.Index(string(index), startMarker), strings.Index(string(index), endMarker)
	if start < 0 || end < start {
		log.Fatal("social metadata markers missing from frontend build")
	}
	tmpl := template.Must(template.New("social metadata").Parse(socialMetadata))
	pages := map[string]pageMetadata{
		"/":        {Title: "A new beginning starts with grace", Description: "A faith-based discipleship ministry and recovery home for women seeking a new beginning in Jesus."},
		"/about":   {Title: "Our story", Description: "Learn about the story and mission of Amazing Grace Ministries."},
		"/team":    {Title: "Know the team", Description: "Meet the people behind Amazing Grace Ministries and read their stories of faith and hope."},
		"/program": {Title: "The women's program", Description: "Learn about our faith-based discipleship ministry and recovery home for women."},
		"/give":    {Title: "Be part of a new beginning", Description: "Get involved and support the mission of Amazing Grace Ministries."},
		"/contact": {Title: "We're here for you", Description: "Contact Amazing Grace Ministries to ask questions or find help."},
	}
	htmlPages := make(map[string]string, len(pages))
	for path, metadata := range pages {
		metadata.URL = siteURL + path
		var tags bytes.Buffer
		if err := tmpl.Execute(&tags, metadata); err != nil {
			log.Fatal(err)
		}
		htmlPages[path] = string(index[:start]) + tags.String() + string(index[end+len(endMarker):])
	}
	files := http.FileServer(http.Dir(directory))
	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet && r.Method != http.MethodHead {
			w.Header().Set("Allow", "GET, HEAD")
			http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
			return
		}
		if page, ok := htmlPages[r.URL.Path]; ok {
			w.Header().Set("Content-Type", "text/html; charset=utf-8")
			http.ServeContent(w, r, "index.html", info.ModTime().Truncate(time.Second), strings.NewReader(page))
			return
		}
		files.ServeHTTP(w, r)
	})
	port := os.Getenv("PORT")
	if port == "" {
		port = "5000"
	}
	log.Printf("Amazing Grace Ministries listening on http://localhost:%s", port)
	log.Fatal(http.ListenAndServe(":"+port, nil))
}

package main

import (
	"log"
	"net/http"
	"os"
)

func main() {
	const directory = "dist"
	if _, err := os.Stat(directory + "/index.html"); err != nil {
		log.Fatal("frontend build not found; run npm install and npm run build first")
	}
	files := http.FileServer(http.Dir(directory))
	pages := map[string]bool{"/": true, "/about": true, "/team": true, "/program": true, "/give": true, "/contact": true}
	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet && r.Method != http.MethodHead {
			w.Header().Set("Allow", "GET, HEAD")
			http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
			return
		}
		if pages[r.URL.Path] {
			http.ServeFile(w, r, directory+"/index.html")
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

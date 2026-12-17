import React from "react";
import { ArrowDown, Plus, Sun } from "lucide-react";

const team = [
  {
    name: "Amber Kitzman",
    role: "Co-Founder & Pastor",
    initials: "AK",
    photo: "/static/images/team/amber.webp",
    photoPosition: "center 25%",
    intro:
      "A story of finding identity, purpose, and a love that changes everything.",
    story: [
      "Before Jesus I had absolutely no idea who I was. I was lost and without any purpose or hope. Major identity issues were the result of childhood trauma and rejection so I was constantly seeking approval and love anywhere I could get it. Introduced to a lifestyle of hell at 13 I believed the lie that, that was my purpose. I involved myself in anything and everything in an attempt to fill a void. Life spiraled from 13 up and by 21 I was an IV drug user on a path of major destruction.",
      "Fast forward to age 25 and I encountered God at Summit Church in a recovery ministry called LifeChangers Outreach. The love of God was literally poured out over me and I knew in that moment that there was a God who loved me. Shame, fear, hate, and depression broke off my life as I fell in love with Jesus. This lit a fire in my soul that even I couldn’t put out.",
      "Now at 36 I run a Women’s recovery home alongside my husband and we get the pleasure of walking out life with these women who are where we used to be. We get to share Jesus with them and see their lives transformed by the power of God 🙌 today I know who I am as Gods daughter. I have a purpose and that’s to know and be known by my loving Heavenly Father",
    ],
  },
  {
    name: "Chris Kitzman",
    role: "Co-Founder & Pastor",
    initials: "CK",
    photo: "/static/images/team/chris.webp",
    photoPosition: "center 30%",
    intro:
      "A renewed life and a calling to walk alongside others toward Jesus.",
    story: [
      "As I was growing up, I was addicted to drugs and alcohol. I had an encounter with Jesus he radically changed my life. But I didn’t know how to live victoriously so I walked away from Christ. In my 40s I got addicted to heroin and opiates, I was suicidal and homeless. Until I had another encounter with Jesus and God brought me to Tennessee. That’s where he changed my life in 2019. I walk in my identity as a son of God. Since then I got married, bought a home, and we founded Amazing Grace Ministries International. We get to walk side-by-side with these ladies and point them to Jesus Christ.",
    ],
  },
  {
    name: "Angel Andrews",
    role: "Program Director",
    initials: "AA",
    photo: "/static/images/team/angel.webp",
    photoPosition: "center 25%",
    intro: "From a place of darkness to a life of joy, purpose, and hope.",
    story: [
      "I came from a place of darkness. I was broken and lost. My grief. Didn’t care if I lived or died. My heart was turning cold and to be 100% honest I didn’t wanna live, but God had different plans. He ordered my steps to Amazing Grace since I’ve been here I’ve got my joy back. I have a Purpose God has given me the biggest heart bigger than I could ever imagine. I’m walking in my destiny. Showing all the ladies what God has brought me through and how faithful he is I can’t even explain in words how blessed I am.",
    ],
  },
  {
    name: "Brandi Roberts",
    role: "Assistant Program Director",
    initials: "BR",
    photo: "/static/images/team/brandi.webp",
    photoPosition: "center 25%",
    intro: "Finding peace and joy in a faith that holds through every season.",
    story: [
      "Jesus has changed my life by strengthening my faith in Him and teaching me to depend on Him for peace and joy! He has taught me that people fail but, He never will! My help comes from the Lord and not from a person or anything in this world! He has given me hope when I had none and has made my dreams a reality! He has showed me He is truly a promise keeper! Every promise is yes and Amen and He has fulfilled so many promises in my life in such a short amount of time! 🙌🏼🔥",
    ],
  },
  {
    name: "Brittney Proctor",
    role: "Teacher",
    initials: "BP",
    photo: "/static/images/team/brittney.webp",
    photoPosition: "center 25%",
    intro: "A journey of surrender, recovery, and discovering what love means.",
    story: [
      "I was in addiction, grief, depression, lost and broken didn’t know the real definition of what love was. I finally surrendered to the plan and purpose God had and has for my life and I couldn’t be happier with the glory to glory he has taking me i am now close to 2 years sober",
    ],
  },
  {
    name: "Sylvia Blair",
    role: "Ministry Operations Coordinator",
    initials: "SB",
    photo: "/static/images/team/sylvia.webp",
    photoPosition: "center 35%",
    intro:
      "Finding peace, strength, and a community where love can grow again.",
    story: [
      "A year ago I was at my lowest and I didn’t think that it could get any better but I turned to Jesus Christ I asked him the help me to regain the power, strength, peace, and the love of my self and others. He sent me a old friend that gave me the number to Amazing Grace Ministries, the moment I walk threw the church doors I felt peace n loved with this walk I have learned how to love again threw Jesus Christ!!! 10 months I have been here I can’t even explain in the words how much he has worked my life!!! He gets all the glory!!!",
    ],
  },
  {
    name: "Susan Firebaugh",
    role: "Intake Coordinator",
    initials: "SW",
    photo: "/static/images/team/Susan Wimberly.webp",
    photoPosition: "center 25%",
    intro: "Finding freedom and identity in the unconditional love of God.",
    story: [
      "In 2019, I went through a faith based program and graduated. It saved my life and began my real pursuit of Jesus and I will always be grateful for that. However, I still had a lot of performance driven ideas and a lot of fear of man in my heart, as well as anxiety. Coming to Amazing Grace changed all that. I knew Pastor Chris and Amber Kitzman and trusted them implicitly and so decided that this was what I needed and thank you Jesus, that was so right! Through real unconditional, love, worship and deliverance. I finally feel free! I finally know that God‘s love for me is unconditional and that He has loved me and has been for me, since before the creation of the Earth. I finally truly feel, that I don’t need drugs or the approval and affirmation of man, to know who I am or feel OK inside, ever again. Thank you, Jesus and thank you, Amazing Grace. I can’t wait to see what the future holds!",
    ],
  },
  {
    name: "Ally Webb",
    role: "Marketing Director",
    initials: "AW",
    photo: "/static/images/team/ally.webp",
    photoPosition: "center 30%",
    intro: "Discovering the confidence, peace, and purpose found in His grace.",
    story: [
      "His Grace taught me how to love, not just others, but myself as well.",
      "His unconditional love turned my inner emptiness into purpose and brought me peace to where I didn’t feel like I was constantly striving to fill a need or to meet man’s approval.",
      "His Truth brought me to a place where I can now walk in the confidence and security of who I was truly created to be, and detach myself from the lies and labels that I, for decades, let the world use to define me.",
      "And His Blood covered and removed every doubt, insecurity, fear, and feeling of insufficiency that I harbored… renewing my mind and guiding me to now flow with His Spirit.",
    ],
  },
  {
    name: "Shawn Webb",
    role: "Mechanic & Marketing Specialist",
    initials: "SW",
    photo: "/static/images/team/shawn.webp",
    photoPosition: "center 25%",
    intro: "Learning that true worth is found in a Redeemer and Savior.",
    story: [
      "As a child, I really was never exposed to church and didn’t have a family that showed affection very often. My parents did the best they could with what they had though.",
      "After experiencing some pretty intense back to back to back trauma in my life, I totally went off the deep end - using drugs and alcohol to drown out my insecurities and depression. The devil had me convinced that I just wasn’t worth it.",
      "Now - I know my worth isn’t (and never was) to be found in the world. It’s found in my Redeemer and Savior Jesus Christ. I owe it all to Him. My joy, my life, and everything that He has planned for me to do from this point forward.",
    ],
  },
];

function TeamCard({ member, index }) {
  return (
    <article
      className='team-card'
      style={{ "--card-delay": `${(index % 3) * 90}ms` }}
    >
      <div className='team-portrait'>
        {member.photo ? (
          <img
            src={member.photo}
            alt={member.name}
            loading='lazy'
            decoding='async'
            style={{ objectPosition: member.photoPosition }}
          />
        ) : (
          <div className='team-placeholder' aria-hidden='true'>
            <span>{member.initials}</span>
            <small>PHOTO COMING SOON</small>
          </div>
        )}
        <span className='team-number' aria-hidden='true'>
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className='team-card-body'>
        <p className='team-role'>{member.role}</p>
        <h3>{member.name}</h3>
        <p className='team-card-intro'>{member.intro}</p>
        <details className='team-story'>
          <summary>
            <span>Read {member.name.split(" ")[0]}’s story</span>
            <span className='story-toggle' aria-hidden='true'>
              <Plus size={18} />
            </span>
          </summary>
          <div className='team-story-content'>
            {member.story.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </details>
      </div>
    </article>
  );
}

export default function Team() {
  return (
    <>
      <section className='team-hero'>
        <div className='shell team-hero-inner'>
          <div className='team-hero-copy'>
            <div className='eyebrow light'>
              <span className='eyebrow-line'></span> THE PEOPLE BEHIND THE
              MISSION
            </div>
            <h1>
              Lives changed.
              <br />
              <em>Hearts to serve.</em>
            </h1>
            <p>
              Every person here has a story. Together, we’re sharing the hope
              we’ve found and walking alongside others as they begin again.
            </p>
            <a href='#meet-the-team' className='button button-light'>
              Meet the team{" "}
              <ArrowDown className='inline-icon' aria-hidden='true' />
            </a>
          </div>
          <div className='team-hero-art' aria-hidden='true'>
            <span className='team-art-orbit orbit-one'></span>
            <span className='team-art-orbit orbit-two'></span>
            <Sun className='team-art-star' strokeWidth={1} aria-hidden='true' />
            <span className='team-art-caption'>FAITH · HOPE · COMMUNITY</span>
          </div>
        </div>
      </section>
      <section id='meet-the-team' className='team-section shell'>
        <div className='team-section-heading'>
          <div>
            <div className='eyebrow'>
              <span className='eyebrow-line'></span> KNOW THE TEAM
            </div>
            <h2>
              Real people.
              <br />
              <em>Remarkable grace.</em>
            </h2>
          </div>
          <div>
            <p>
              Get to know the people who pour their hearts into this
              ministry—and the personal stories that shape their passion for
              serving others.
            </p>
            <p className='team-story-note'>
              Stories are shared in their own words.
            </p>
          </div>
        </div>
        <div className='team-grid'>
          {team.map((member, index) => (
            <TeamCard key={member.name} member={member} index={index} />
          ))}
        </div>
      </section>
      <section className='team-quote'>
        <div className='shell'>
          <span className='eyebrow'>
            <span className='eyebrow-line'></span> BETTER TOGETHER
          </span>
          <p>
            Different stories. <em>One shared hope.</em>
          </p>
          <span>WALKING TOGETHER IN FAITH</span>
        </div>
      </section>
    </>
  );
}

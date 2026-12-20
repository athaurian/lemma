---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q098"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 58
question_label: "9.9 Exercise 58"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 513)"
rubric_files: []
has_diagram: false
---

## Problem

Let $f(x)$ be a function that possesses at least $n$ derivatives at $x=a$ and let $P_n(x)$ be the Taylor polynomial of order $n$ based at $a$. Show that

$$P_n(a)=f(a),\quad P_n'(a)=f'(a),\quad P_n''(a)=f''(a),\quad \ldots,\quad P_n^{(n)}(a)=f^{(n)}(a)$$

## Hint

Write $P_n(x)=\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}(x-a)^k$ and differentiate $j$ times, then set $x=a$.

## Solution

By definition

$$P_n(x)=\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}(x-a)^k.$$

Fix $j$ with $0\le j\le n$ and differentiate $j$ times. For $k\ge j$ the $k$th term becomes

$$\frac{f^{(k)}(a)}{k!}\cdot k(k-1)\cdots(k-j+1)(x-a)^{k-j}=\frac{f^{(k)}(a)}{(k-j)!}(x-a)^{k-j},$$

while terms with $k<j$ vanish. Setting $x=a$ kills every term with $k>j$ (because of the factor $(x-a)^{k-j}$) and leaves only $k=j$:

$$P_n^{(j)}(a)=\frac{f^{(j)}(a)}{0!}=f^{(j)}(a).$$

Taking $j=0,1,\ldots,n$ gives exactly the stated identities.

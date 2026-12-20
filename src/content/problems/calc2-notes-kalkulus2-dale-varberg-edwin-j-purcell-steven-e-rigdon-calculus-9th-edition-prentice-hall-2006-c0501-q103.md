---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q103"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 63
question_label: "9.9 Exercise 63"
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

Let $g(x)=p(x)+x^{n+1}f(x)$, where $p(x)$ is a polynomial of degree at most $n$ and $f$ has derivatives through order $n$. Show that $p(x)$ is the Maclaurin polynomial of order $n$ for $g$.

## Hint

Every derivative of $x^{n+1}f(x)$ of order at most $n$ is zero at $x=0$, which means $g$ and $p$ have the same derivatives up to order $n$ at $0$.

## Solution

Write $q(x)=x^{n+1}f(x)$, so $g=p+q$. Fix $k$ with $0\le k\le n$. By the Leibniz rule, $q^{(k)}(x)$ is a finite sum of terms

$$\binom{k}{j}x^{(n+1)(k-j)}\,f^{(k-j)}(x)$$

(up to constant factors), each containing a factor $x^{n+1-k}$ or a higher power of $x$. Since $k\le n$, every term has a positive power of $x$. Therefore $q^{(k)}(0)=0$. Hence

$$g^{(k)}(0)=p^{(k)}(0),\qquad k=0,1,\ldots,n.$$

Hence the Maclaurin polynomial of order $n$ of $g$ is

$$\sum_{k=0}^{n}\frac{g^{(k)}(0)}{k!}x^k=\sum_{k=0}^{n}\frac{p^{(k)}(0)}{k!}x^k=p(x),$$

where the last equality is valid because $p$ has degree at most $n$ and equals its own Maclaurin polynomial of order $n$.

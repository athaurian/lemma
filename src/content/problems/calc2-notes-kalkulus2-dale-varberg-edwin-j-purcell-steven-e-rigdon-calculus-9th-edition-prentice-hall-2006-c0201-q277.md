---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q277"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.1 - Introduction to Area"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 25
question_label: "4.1 Exercise 25"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 231)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Add both sides of the two equalities below, solve for $S$, and thereby give another proof of Formula 1.
$$
\begin{aligned}
S &= 1 + 2 + 3 + \cdots + (n-2) + (n-1) + n \\
S &= n + (n-1) + (n-2) + \cdots + 3 + 2 + 1
\end{aligned}
$$

## Hint

Adding term by term pairs each number with its complement to $n+1$.

## Solution

Adding the two equalities term by term, each of the $n$ column sums equals $n+1$:
$$2S = (1+n) + (2+(n-1)) + \cdots + (n+1) = n(n+1).$$
Hence
$$S = 1 + 2 + \cdots + n = \boxed{\frac{n(n+1)}{2}},$$
which is Formula 1.

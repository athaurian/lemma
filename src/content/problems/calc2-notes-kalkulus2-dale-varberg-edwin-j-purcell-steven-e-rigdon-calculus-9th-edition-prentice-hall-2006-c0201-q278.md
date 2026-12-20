---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q278"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.1 - Introduction to Area"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 26
question_label: "4.1 Exercise 26"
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

Prove the following formula for a **geometric sum**:
$$\sum_{k=0}^{n} ar^k = a + ar + ar^2 + \cdots + ar^n = \frac{a - ar^{n+1}}{1 - r} \quad (r \neq 1)$$
Hint: Let $S = a + ar + \cdots + ar^n$. Simplify $S - rS$ and solve for $S$.

## Hint

Form $S - rS$; almost all terms cancel.

## Solution

Let $S = a + ar + ar^2 + \cdots + ar^n$. Then
$$rS = ar + ar^2 + \cdots + ar^n + ar^{n+1}.$$
Subtracting term by term,
$$S - rS = a - ar^{n+1}.$$
Since $r \neq 1$, solve for $S$:
$$S = \frac{a - ar^{n+1}}{1 - r} = a\,\frac{1 - r^{n+1}}{1 - r}.$$

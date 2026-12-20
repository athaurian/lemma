---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q188"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-review-sample-test"
question_number: 42
question_label: "Sample Test 42"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 515)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 37-42, find the convergence set for the power series.

$$\sum_{n=0}^{\infty} \frac{n!(x+1)^n}{3^n}$$

## Hint

Apply the ratio test and note that it forces $x = -1$.

## Solution

Apply the ratio test to the term $a_n = \frac{n!(x+1)^n}{3^n}$:
$$\left|\frac{a_{n+1}}{a_n}\right| = \frac{(n+1)|x+1|}{3}.$$
For $x \ne -1$ this tends to $\infty$, so the series diverges. For $x = -1$ every term is $0$, so the series converges.

The radius of convergence is $0$, and the convergence set is $\{-1\}$.

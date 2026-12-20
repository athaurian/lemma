---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q072"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.1"
paper_slug: "varberg-calculus-9e-ps01"
question_number: 72
question_label: "72"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 17)"
rubric_files: []
has_diagram: false
---

## Problem

Which of the following are true? Unless it is stated otherwise, assume that $x$, $y$, and $\varepsilon$ are real numbers.

(a) For every $x$, $x < x+1$.

(b) There exists a natural number $N$ such that all prime numbers are less than $N$. (A prime number is a natural number whose only factors are $1$ and itself.)

(c) For every $x > 0$, there exists a $y$ such that $y > \frac{1}{x}$.

(d) For every positive $x$, there exists a natural number $n$ such that $\frac{1}{n} < x$.

(e) For every positive $\varepsilon$, there exists a natural number $n$ such that $\frac{1}{2^{n}} < \varepsilon$.

## Hint

For true statements, construct the witness. For false ones, recall that there are infinitely many primes.

## Solution

(a) $\boxed{\text{True}}$: subtracting $x$ from both sides gives $0 < 1$.

(b) $\boxed{\text{False}}$: there are infinitely many primes (Euclid), so no natural number exceeds all of them.

(c) $\boxed{\text{True}}$: given $x > 0$, take $y = \frac{2}{x} > \frac{1}{x}$.

(d) $\boxed{\text{True}}$: by the Archimedean property, $1/x$ is exceeded by some natural number $n$, so $\frac{1}{n} < x$.

(e) $\boxed{\text{True}}$: $2^{n}$ grows without bound, so $\frac{1}{2^{n}}$ can be made smaller than any given positive $\varepsilon$ (take $n$ with $2^{n} > 1/\varepsilon$).

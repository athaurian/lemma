---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q065"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 53
question_label: "8.4 Exercise 53"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 455)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

(Gamma Function) Let $\Gamma(n) = \int_0^\infty x^{n-1}e^{-x}\,dx$, $n > 0$. This integral converges by Problems 51 and 52. Show each of the following (note that the gamma function is defined for every positive real number $n$):

(a) $\Gamma(1) = 1$
(b) $\Gamma(n+1) = n\Gamma(n)$
(c) $\Gamma(n+1) = n!$, if $n$ is a positive integer.

## Hint

(b) is integration by parts on $x^ne^{-x}$.

## Solution

(a) $\Gamma(1) = \int_0^\infty e^{-x}dx = \left[-e^{-x}\right]_0^\infty = 1$.

(b) Integrate by parts with $u = x^n$, $dv = e^{-x}dx$:

$$\Gamma(n+1) = \int_0^\infty x^ne^{-x}dx = \left[-x^ne^{-x}\right]_0^\infty + n\int_0^\infty x^{n-1}e^{-x}dx = n\Gamma(n),$$

since $x^ne^{-x} \to 0$ at both ends.

(c) By induction on the positive integer $n$. For $n = 1$: $\Gamma(2) = 1\cdot\Gamma(1) = 1 = 1!$. If $\Gamma(n+1) = n!$, then $\Gamma(n+2) = (n+1)\Gamma(n+1) = (n+1)n! = (n+1)!$. Hence $\Gamma(n+1) = n!$ for every positive integer $n$.
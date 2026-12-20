---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q215"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.1 - Infinite Sequences"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 50
question_label: "9.1 Exercise 50"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 463)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

50. Prove that if $\{a_n\}$ converges and $\{b_n\}$ diverges then $\{a_n+b_n\}$ diverges.

## Hint

Argue by contradiction using the linearity of convergent limits.

## Solution

Suppose, toward a contradiction, that $\{a_n+b_n\}$ converges, say $a_n+b_n \to c$, and let $a_n \to a$. Since

$$b_n = (a_n+b_n) - a_n,$$

the difference of two convergent sequences converges, so $b_n \to c - a$, contradicting that $\{b_n\}$ diverges. Hence $\{a_n+b_n\}$ diverges.

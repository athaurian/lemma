---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q709
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 6 Review: Concepts Test'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ch6-concepts
question_number: 9
question_label: '9'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: true-false
choices:
- key: "T"
  text: "True"
- key: "F"
  text: "False"
correct_choice: "T"
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 389 / book p. 380)
has_diagram: false
---
## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

9. The functions $f(x) = 4 + e^{x}$ and $g(x) = \ln(x - 4)$ are inverses of each other.

## Hint

Check the statement against the definition or identity it invokes, and look for a counterexample before accepting it.

## Solution

**True.** $g(f(x)) = \ln\left((4+e^{x}) - 4\right) = \ln e^{x} = x$ for all $x$, and $f(g(x)) = 4 + e^{\ln(x-4)} = 4 + (x-4) = x$ for $x > 4$. The domains and ranges match: $f: \mathbb{R} \to (4,\infty)$ and $g: (4,\infty) \to \mathbb{R}$.

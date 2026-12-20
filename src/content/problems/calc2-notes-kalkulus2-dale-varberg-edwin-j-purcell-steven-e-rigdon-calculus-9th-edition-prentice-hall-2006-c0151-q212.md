---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q212
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 18
question_label: '18'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q212.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Use the Concavity Theorem to determine where the given function is concave up and where it is concave down. Also find all inflection points.

$$G(x) = 24x^2 + 12\sin^2 x$$

## Hint

Differentiate twice and bound the cosine term that appears.

## Solution

Differentiate:

$$G'(x) = 48x + 24\sin x\cos x = 48x + 12\sin 2x,$$

$$G''(x) = 48 + 24\cos 2x.$$

Since $\cos 2x \ge -1$, we get $G''(x) \ge 48 - 24 = 24 > 0$ for all $x$. Hence $G$ is concave up on $(-\infty, \infty)$, concave down nowhere, and has no inflection points.

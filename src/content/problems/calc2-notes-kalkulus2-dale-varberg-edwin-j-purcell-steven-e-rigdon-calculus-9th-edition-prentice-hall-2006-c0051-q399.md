---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q399"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 0.8, Chapter Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ch08-ct"
question_number: 44
question_label: "44"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "prerequisites"
difficulty: 2
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "F"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 60 / book p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

The range of the function $f(x) = \tan x - \sec x$ is the set $(-\infty, -1] \cup [1, \infty)$.

## Hint

Simplify with the half-angle tangent and note that it can be zero.

## Solution

$\tan x - \sec x = \dfrac{\sin x - 1}{\cos x} = -\dfrac{1 - \sin x}{\cos x} = -\tan\left(\dfrac{\pi}{4} - \dfrac{x}{2}\right)$, which takes every real value except $0$ (the value $0$ would need $\sin x = 1$, where $\cos x = 0$ and the function is undefined). The claimed set is wrong: at $x = \pi/4$, $f(x) = 1 - \sqrt{2} \approx -0.414$, which lies in neither $(-\infty, -1]$ nor $[1, \infty)$.

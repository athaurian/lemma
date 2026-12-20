---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q190"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Chapter Review (Concepts Test)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-ct"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "true"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q190.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 331)"
rubric_files: []
has_diagram: false
---

## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

The centroid of the region bounded by $y = \cos x$, $y = 0$, $x = 0$, and $x = 2\pi$ is at $(\pi, 0)$.

## Hint

The half-turn $(x, y) \mapsto (2\pi - x, -y)$ maps the region to itself.

## Solution

The region is invariant under the half-turn about $(\pi, 0)$ that sends $(x, y)$ to $(2\pi - x, -y)$, since $\cos(2\pi - x) = \cos x$. A centroid is carried to the centroid by an isometry, and the only fixed point of this half-turn is $(\pi, 0)$, so the centroid must be $(\pi, 0)$.

The integrals confirm it. The area is

$$A = \int_0^{2\pi} |\cos x|\, dx = 1 + 2 + 1 = 4,$$

and

$$\bar{y} = \frac{1}{A} \int_0^{2\pi} \frac{1}{2}\cos x \, |\cos x|\, dx = \frac{1}{2A}\left(\frac{\pi}{4} - \frac{\pi}{2} + \frac{\pi}{4}\right) = 0,$$

while symmetry about $x = \pi$ gives $\bar{x} = \pi$.

$$\boxed{\text{True}}$$

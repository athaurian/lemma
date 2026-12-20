---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q173"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 1.3, Problem Set 1.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-ps13"
question_number: 50
question_label: "50"
language: "en"
topics:
  - "derivative-and-integral-review"
proposed_topics:
  - "limits-and-continuity"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0051-q173.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 82 / book p. 73)"
rubric_files: []
has_diagram: false
---

## Problem

Let $R$ be the rectangle joining the midpoints of the sides of the quadrilateral $Q$ that has vertices $(\pm x, 0)$ and $(0, \pm 1)$. Calculate
$$\lim_{x\to 0}\frac{\text{perimeter of } R}{\text{perimeter of } Q}.$$

## Hint

The midpoints are $(\pm x/2, \pm 1/2)$, so $R$ has sides $x$ and $1$. Each side of $Q$ has length $\sqrt{x^2 + 1}$.

## Solution

The midpoints of the sides of $Q$ are $(\pm x/2, \pm 1/2)$, so $R$ has side lengths $x$ and $1$ and perimeter $2(x + 1)$. Each side of $Q$ has length $\sqrt{x^2 + 1}$, so its perimeter is $4\sqrt{x^2 + 1}$. Hence
$$\lim_{x\to 0}\frac{2(x + 1)}{4\sqrt{x^2 + 1}} = \frac{2}{4} = \frac{1}{2}.$$

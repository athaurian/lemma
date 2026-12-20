---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q304"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 3
question_label: "14.2 Exercise 3"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q304.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 749)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, evaluate each line integral.

$$\int_C (\sin x + \cos y)\,ds; \quad C \text{ is the line segment from } (0,0) \text{ to } (\pi, 2\pi).$$

## Hint

Parametrize the segment as $x = \pi t$, $y = 2\pi t$, $0 \le t \le 1$.

## Solution

Take $x = \pi t$, $y = 2\pi t$ for $0 \le t \le 1$. Then $dx = \pi\,dt$, $dy = 2\pi\,dt$, and
$$ds = \sqrt{\pi^2 + 4\pi^2}\,dt = \pi\sqrt{5}\,dt.$$
So
$$\int_C (\sin x + \cos y)\,ds = \pi\sqrt{5}\int_0^1 (\sin \pi t + \cos 2\pi t)\,dt = \pi\sqrt{5}\left[-\frac{\cos\pi t}{\pi} + \frac{\sin 2\pi t}{2\pi}\right]_0^1 = 2\sqrt{5}.$$

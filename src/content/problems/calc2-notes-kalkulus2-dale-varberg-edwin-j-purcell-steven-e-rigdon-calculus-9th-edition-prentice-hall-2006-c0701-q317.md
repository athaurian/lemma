---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q317"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 16
question_label: "14.2 Exercise 16"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q317.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 750)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, evaluate each line integral.

$$\int_C (x+y+z)\,dx + (x-2y+3z)\,dy + (2x+y-z)\,dz; \quad C \text{ is the line segment from } (0,0,0) \text{ to } (2,3,4).$$

## Hint

Take $x = 2t$, $y = 3t$, $z = 4t$, $0 \le t \le 1$.

## Solution

Take $x = 2t$, $y = 3t$, $z = 4t$ for $0 \le t \le 1$. Then $dx = 2\,dt$, $dy = 3\,dt$, $dz = 4\,dt$, and
$$x+y+z = 9t, \quad x-2y+3z = 8t, \quad 2x+y-z = 3t.$$
Hence
$$\int_C = \int_0^1 (9t\cdot 2 + 8t\cdot 3 + 3t\cdot 4)\,dt = \int_0^1 54t\,dt = 27.$$

---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q181"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 29
question_label: "13.8 Exercise 29"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q181.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 727)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that the left sphere in Figure 10 has density $k$ and the right sphere density $ck$. Find the $y$-coordinate of the center of mass of this two-sphere solid (convince yourself that the analogue of Problem 33 of Section 13.5 is valid).

## Hint

Each sphere behaves as a point mass at its center. In Figure 10 the centers are at $y = -b$ and $y = b$, and the masses are $m$ and $cm$.

## Solution

Both spheres have radius $a$, so the left sphere has mass $m = \frac{4\pi a^3 k}{3}$ and the right sphere has mass $cm$. A homogeneous sphere attracts (or balances) as if all its mass were at its center, so the center of mass is that of the two point masses $m$ at $y = -b$ and $cm$ at $y = b$ (by the analogue of Problem 33 of Section 13.5):

$$\bar y = \frac{m(-b) + (cm)(b)}{m + cm} = \boxed{\frac{b(c-1)}{c+1}}.$$

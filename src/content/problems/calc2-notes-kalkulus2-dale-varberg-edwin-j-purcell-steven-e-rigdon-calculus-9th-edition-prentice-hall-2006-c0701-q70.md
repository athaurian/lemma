---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q70"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 31
question_label: "13.5 Exercise 31"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q70.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 709)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find $I_x$, $I_y$, and $I_z$ for the two-piece lamina of constant density $k$ shown in Figure 8 (see Problems 23 and 28).

## Hint

Figure 8 shows two disks of radius $a$ centered on the $x$-axis at $(\pm 2a, 0)$. Use the Parallel Axis Theorem for $I_y$.

## Solution

Each piece is a disk of radius $a$ and mass $\pi k a^2$, centered on the $x$-axis at $(\pm 2a,0)$. The $x$-axis passes through both centers, giving $$I_x = 2\cdot\frac{\pi k a^4}{4} = \boxed{\frac{\pi k a^4}{2}}$$ For the $y$-axis, the Parallel Axis Theorem gives, for each disk, $\frac{\pi k a^4}{4}+\pi k a^2(2a)^2 = \frac{17\pi k a^4}{4}$, so $$I_y = \boxed{\frac{17\pi k a^4}{2}}$$ $$I_z = I_x+I_y = \boxed{9\pi k a^4}$$

---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q215"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 9
question_label: "13.10 Concepts Test 9"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "T"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $\delta(x,y) = k$ gives the density of a lamina at $(x,y)$, the coordinates of the center of mass of the lamina do not involve $k$.

## Hint

Write $\bar x = M_y/m$ with $m = \iint \delta\,dA$ and $M_y = \iint x\delta\,dA$.

## Solution

For constant density $\delta = k$,
$$m = \iint_R k\,dA = kA, \qquad M_y = \iint_R kx\,dA = k\iint_R x\,dA, \qquad M_x = k\iint_R y\,dA,$$
where $A$ is the area of $R$. Hence
$$\bar x = \frac{M_y}{m} = \frac{1}{A}\iint_R x\,dA, \qquad \bar y = \frac{M_x}{m} = \frac{1}{A}\iint_R y\,dA,$$
and $k$ cancels for $k>0$. The center of mass is the centroid of the lamina, independent of $k$. The assertion is **true**.

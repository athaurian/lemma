---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q022"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps116"
question_number: 22
question_label: "11.6 Exercise 22"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q022.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 601 / book p. 592)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the distance between the skew lines

$$x = 1+2t, \quad y = -3+4t, \quad z = -1-t$$

and

$$x = 4-2t, \quad y = 1+3t, \quad z = 2t$$

(see Problem 21).

## Hint

Use $d = |\overrightarrow{PQ}\cdot(\mathbf{d}_1\times\mathbf{d}_2)| / \|\mathbf{d}_1\times\mathbf{d}_2\|$ with one point on each line.

## Solution

Take $P = (1,-3,-1)$ and $Q = (4,1,0)$, so $\overrightarrow{PQ} = (3,4,1)$. The directions are $\mathbf{d}_1 = (2,4,-1)$ and $\mathbf{d}_2 = (-2,3,2)$, and

$$\mathbf{n} = \mathbf{d}_1 \times \mathbf{d}_2 = (11,-2,14).$$

Then

$$d = \frac{|(3,4,1)\cdot(11,-2,14)|}{\sqrt{121+4+196}} = \frac{|33-8+14|}{\sqrt{321}} = \frac{39}{\sqrt{321}}.$$

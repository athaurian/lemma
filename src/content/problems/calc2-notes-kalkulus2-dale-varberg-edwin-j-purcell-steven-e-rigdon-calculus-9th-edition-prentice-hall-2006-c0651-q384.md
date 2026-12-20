---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q384"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 384
question_label: "13.3 Exercise 39"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q384.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 699)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate $\displaystyle\iint_{S}xy^{2}\,dA$, where $S$ is the region shown in Figure 16.

## Hint

Figure 16 shows two shaded triangles: $0\le y\le 2$ with $0\le x\le 2-y$, and $2\le y\le 4$ with $0\le x\le y-2$.

## Solution

From Figure 16 the region $S$ consists of two triangles,
$$S=\{(x,y):0\le y\le 2,\ 0\le x\le 2-y\}\cup\{(x,y):2\le y\le 4,\ 0\le x\le y-2\}.$$
Hence
$$\iint_{S}xy^{2}\,dA=\int_{0}^{2}\int_{0}^{2-y}xy^{2}\,dx\,dy+\int_{2}^{4}\int_{0}^{y-2}xy^{2}\,dx\,dy$$
$$=\frac{1}{2}\int_{0}^{2}(2-y)^{2}y^{2}\,dy+\frac{1}{2}\int_{2}^{4}(y-2)^{2}y^{2}\,dy=\frac{1}{2}\cdot\frac{16}{15}+\frac{1}{2}\cdot\frac{496}{15}=\frac{256}{15}.$$

---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q122"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 122
question_label: "12.8 Exercise 22"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q122.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 673)"
rubric_files: []
has_diagram: false
---

## Problem

22. Find the point on the plane $2x+4y+3z=12$ that is closest to the origin. What is the minimum distance?

## Hint

Minimize $d^{2}=x^{2}+y^{2}+z^{2}$ subject to $2x+4y+3z=12$.

## Solution

Minimize $d^{2}=x^{2}+y^{2}+z^{2}$ subject to $2x+4y+3z=12$. Lagrange's equations $2x=2\lambda$, $2y=4\lambda$, $2z=3\lambda$ give
$$x=\lambda,\qquad y=2\lambda,\qquad z=\frac{3\lambda}{2}.$$
The constraint gives $2\lambda+8\lambda+\frac{9\lambda}{2}=\frac{29\lambda}{2}=12$, so $\lambda=\frac{24}{29}$ and
$$\left(\frac{24}{29},\frac{48}{29},\frac{36}{29}\right).$$
Then
$$d^{2}=\frac{576+2304+1296}{841}=\frac{4176}{841}=\frac{144}{29},$$
so the minimum distance is $d=\frac{12}{\sqrt{29}}$.

---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q168"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 168
question_label: "12.9 Exercise 14"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q168.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
references:
  - kind: "problem"
    label: "Problem 22"
    id: null
    source: "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf"
    page: 673
    excerpt: "Find the point on the plane $2x+4y+3z=12$ that is closest to the origin. What is the minimum distance?"
has_diagram: false
---

## Problem

In Problems 13-20, use the method of Lagrange multipliers to solve these problems from Section 12.8.

14. Problem 22

## Hint

This is Problem 22 of Section 12.8: find the point on $2x+4y+3z=12$ closest to the origin. Minimize $x^{2}+y^{2}+z^{2}$ on the plane.

## Solution

Minimize $f=x^{2}+y^{2}+z^{2}$ subject to $g=2x+4y+3z-12=0$. Lagrange's equations:
$$2x=2\lambda,\qquad 2y=4\lambda,\qquad 2z=3\lambda,$$
so $x=\lambda$, $y=2\lambda$, $z=\frac{3\lambda}{2}$. The constraint gives
$$2\lambda+8\lambda+\frac{9\lambda}{2}=\frac{29\lambda}{2}=12,$$
so $\lambda=\frac{24}{29}$ and the closest point is
$$\left(\frac{24}{29},\frac{48}{29},\frac{36}{29}\right).$$
The minimum distance is
$$d^{2}=\frac{576+2304+1296}{841}=\frac{4176}{841}=\frac{144}{29},\qquad d=\frac{12}{\sqrt{29}}.$$

---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q141"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 141
question_label: "12.8 Exercise 41"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q141.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 674)"
rubric_files: []
has_diagram: false
---

## Problem

41. Find the shape of the triangle of largest area that can be inscribed in a circle of radius $r$. Hint: Let $\alpha$, $\beta$, and $\gamma$ be the central angles that subtend the three sides of the triangle. Show that the area of the triangle is $\frac12 r^{2}[\sin\alpha+\sin\beta-\sin(\alpha+\beta)]$. Maximize.

## Hint

With $\gamma=2\pi-\alpha-\beta$ we have $\sin\gamma=-\sin(\alpha+\beta)$, so the area is $\frac12 r^{2}[\sin\alpha+\sin\beta+\sin\gamma]$. Set both partial derivatives to zero.

## Solution

Let $\alpha$, $\beta$, $\gamma$ be the central angles that subtend the sides, so $\alpha+\beta+\gamma=2\pi$. The triangle is the union of three isosceles triangles with two sides $r$ and apex angle $\alpha$, $\beta$, $\gamma$, and each has area $\frac12 r^{2}\sin(\text{apex angle})$. Hence
$$A=\frac12 r^{2}(\sin\alpha+\sin\beta+\sin\gamma)=\frac12 r^{2}[\sin\alpha+\sin\beta-\sin(\alpha+\beta)].$$

Maximize $h=\sin\alpha+\sin\beta-\sin(\alpha+\beta)$:
$$h_\alpha=\cos\alpha-\cos(\alpha+\beta)=0,\qquad h_\beta=\cos\beta-\cos(\alpha+\beta)=0.$$
Therefore $\cos\alpha=\cos\beta=\cos(\alpha+\beta)$, which forces $\alpha=\beta$ and then $\cos\alpha=\cos(2\alpha)$. With $\cos(2\alpha)=2\cos^{2}\alpha-1$:
$$2\cos^{2}\alpha-\cos\alpha-1=0\ \Longrightarrow\ \cos\alpha=1\ \text{or}\ \cos\alpha=-\frac12.$$
The first choice is degenerate, so $\alpha=\frac{2\pi}{3}$ and similarly $\beta=\gamma=\frac{2\pi}{3}$.

The triangle is **equilateral**, and its maximum area is
$$A=\frac12 r^{2}\cdot 3\sin\frac{2\pi}{3}=\frac{3\sqrt3}{4}r^{2}.$$

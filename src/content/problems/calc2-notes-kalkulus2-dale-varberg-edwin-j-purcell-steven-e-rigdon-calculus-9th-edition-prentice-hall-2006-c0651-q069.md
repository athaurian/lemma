---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q069"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 69
question_label: "12.6 Exercise 33"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q069.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 661)"
rubric_files: []
has_diagram: false
---

## Problem

33. Leaving from the same point $P$, airplane A flies due east while airplane B flies N $50^{\circ}$ E. At a certain instant, A is 200 miles from $P$ flying at 450 miles per hour, and B is 150 miles from $P$ flying at 400 miles per hour. How fast are they separating at that instant?

## Hint

Put $P$ at the origin with east along the $x$-axis, write the position and velocity vectors, and differentiate $d^{2}=|\mathbf{r}_{A}-\mathbf{r}_{B}|^{2}$.

## Solution

Place $P$ at the origin, with east along the $x$-axis. At the instant in question,
$$\mathbf{r}_{A}=(200,0),\qquad \mathbf{r}_{B}=150(\sin 50^{\circ},\cos 50^{\circ}),$$
$$\mathbf{v}_{A}=(450,0),\qquad \mathbf{v}_{B}=400(\sin 50^{\circ},\cos 50^{\circ}).$$
The separation $d=|\mathbf{r}_{A}-\mathbf{r}_{B}|$ satisfies
$$d^{2}=(200-150\sin 50^{\circ})^{2}+(150\cos 50^{\circ})^{2}=62500-60000\sin 50^{\circ},$$
so $d=50\sqrt{25-24\sin 50^{\circ}}\approx 128.60$ miles. Also,
$$(\mathbf{r}_{A}-\mathbf{r}_{B})\cdot(\mathbf{v}_{A}-\mathbf{v}_{B})=150000-147500\sin 50^{\circ}=2500(60-59\sin 50^{\circ}).$$
Since $d(d^{2})/dt=2d\,d'$,
$$\frac{dd}{dt}=\frac{(\mathbf{r}_{A}-\mathbf{r}_{B})\cdot(\mathbf{v}_{A}-\mathbf{v}_{B})}{d}=\frac{50(60-59\sin 50^{\circ})}{\sqrt{25-24\sin 50^{\circ}}}\approx 287.8\ \text{miles per hour}.$$
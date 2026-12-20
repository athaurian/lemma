---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q015"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 15
question_label: "12.5 Exercise 15"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q015.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

Sketch the level curve of $f(x,y)=y/x^{2}$ that goes through $\mathbf{p}=(1,2)$. Calculate the gradient vector $\nabla f(\mathbf{p})$ and draw this vector, placing its initial point at $\mathbf{p}$. What should be true about $\nabla f(\mathbf{p})$?

## Hint

The level curve through $\mathbf{p}$ is $y/x^{2}=2$. Compare the tangent slope of this curve with the slope of $\nabla f$.

## Solution

The level curve through $\mathbf{p}=(1,2)$ is
$$\frac{y}{x^{2}}=2 \quad\Longleftrightarrow\quad y=2x^{2},$$
an upward-opening parabola with vertex at the origin, passing through $(1,2)$.

Since $\nabla f=\left(-\frac{2y}{x^{3}},\ \frac{1}{x^{2}}\right)$,
$$\nabla f(1,2)=(-4,1).$$

Sketch: draw the parabola $y=2x^{2}$ and the arrow with initial point $(1,2)$ and components $(-4,1)$, pointing up and to the left across the parabola. The tangent line of $y=2x^{2}$ at $x=1$ has slope $4$, while the gradient vector has slope $-1/4$. Thus $\nabla f(\mathbf{p})$ is perpendicular to the level curve at $\mathbf{p}$, and it points toward the side where $f$ increases.

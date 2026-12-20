---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q148"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 148
question_label: "12.8 Exercise 48"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q148.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 675)"
rubric_files: []
has_diagram: false
---

## Problem

48. In Problems 43-53, use your technology to find the point where the indicated maximum or minimum occurs and give the functional value at this point. Note that Problems 43-47 refer to the five functions from Section 12.1.

$f(x,y)=-x/(x^{2}+y^{2})$, $f(0,0)=0$; $-1\le x\le 1$, $-1\le y\le 1$; global maximum and global minimum. Be careful.

## Hint

The origin is a singularity of the formula, and there are no interior critical points. On each side of the square reduce to a one-variable function.

## Solution

For $(x,y)\ne(0,0)$,
$$f_x=\frac{x^{2}-y^{2}}{(x^{2}+y^{2})^{2}},\qquad f_y=\frac{2xy}{(x^{2}+y^{2})^{2}}.$$
Setting both to zero gives $x^{2}=y^{2}$ and $x=0$ or $y=0$, hence $x=y=0$, where $f$ is defined separately as $0$. So there is no interior critical point and the extrema lie on the boundary of the square.

- $x=-1$: $f=\frac{1}{1+y^{2}}$, largest value $1$ at $y=0$.
- $x=1$: $f=-\frac{1}{1+y^{2}}$, smallest value $-1$ at $y=0$.
- $y=\pm 1$: $f=-\frac{x}{x^{2}+1}$, which ranges from $\frac12$ at $x=-1$ to $-\frac12$ at $x=1$.

Comparing these values, the **global maximum is $1$** at $(-1,0)$ and the **global minimum is $-1$** at $(1,0)$. The function is not continuous at the origin, where it equals $0$, but that value lies between the extremes.

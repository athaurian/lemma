---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q244"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 21
question_label: "13.10 Sample Test Problem 21"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q244.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 738)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use a transformation to evaluate the integral
$$\iint_R \sin(x-y)\cos(x+y)\,dA$$
where $R$ is the rectangle with vertices $(0,0)$, $(\pi/2,-\pi/2)$, $(\pi,0)$, and $(\pi/2,\pi/2)$.

## Hint

Set $u = x-y$, $v = x+y$. The rotated square becomes the square $0\le u\le\pi$, $0\le v\le\pi$.

## Solution

Let $u = x-y$ and $v = x+y$. The four vertices map to $(u,v) = (0,0)$, $(\pi,0)$, $(\pi,\pi)$, $(0,\pi)$, so $R$ becomes the square $0\le u\le\pi$, $0\le v\le\pi$. The Jacobian is
$$\frac{\partial(u,v)}{\partial(x,y)} = \begin{vmatrix} 1 & -1 \\ 1 & 1 \end{vmatrix} = 2,$$
so $dA = dx\,dy = \frac{1}{2}\,du\,dv$. Hence
$$\iint_R \sin(x-y)\cos(x+y)\,dA = \frac{1}{2}\int_0^\pi\int_0^\pi \sin u\cos v\,du\,dv = \frac{1}{2}\left[\int_0^\pi\sin u\,du\right]\left[\int_0^\pi\cos v\,dv\right] = \frac{1}{2}\cdot 2\cdot 0 = \boxed{0}$$

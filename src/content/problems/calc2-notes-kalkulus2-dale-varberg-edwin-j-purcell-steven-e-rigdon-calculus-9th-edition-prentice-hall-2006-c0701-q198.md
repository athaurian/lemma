---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q198"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 17
question_label: "13.9 Exercise 17"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q198.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 736)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 17-20, use a transformation to evaluate the given double integral over the region $R$ which is the triangle with vertices $(1,0)$, $(4,0)$, and $(4,3)$.

$$\iint_R \ln\frac{x+y}{x-y}\,dA$$

## Hint

Take $u = x+y$ and $v = x-y$, so that the integrand becomes $\ln(u/v)$ and $dA = \frac{1}{2}\,du\,dv$.

## Solution

Let $u = x+y$ and $v = x-y$. Then $x = \frac{u+v}{2}$, $y = \frac{u-v}{2}$, and $|J| = \frac{1}{2}$. The vertices map to $(1,1)$, $(4,4)$, $(7,1)$, so the triangle in the $uv$-plane is $1 \le v \le 4$, $v \le u \le 8-v$. Hence

$$\iint_R \ln\frac{x+y}{x-y}\,dA = \frac{1}{2}\int_1^4\int_v^{8-v} \ln\frac{u}{v}\,du\,dv.$$

Integrating by parts in $u$ gives $\int_v^{8-v}\ln\frac{u}{v}\,du = \left[(8-v)\ln\frac{8-v}{v} - (8-2v)\right]$. Integrating that in $v$ on $[1,4]$ and multiplying by $\frac{1}{2}$,

$$= \boxed{\frac{3}{2} + \frac{49}{4}\ln 7 - 32\ln 2} \approx 3.157.$$

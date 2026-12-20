---
id: "calc2-npc-lp-14-q25"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 25
question_label: "D1"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q25.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian D. Hitung nilai integral lipat dua berikut dengan menggunakan transformasi variabel yang diberikan.

$$\iint_{R} xy\,dA$$ di mana $R$ adalah daerah di kuadran pertama yang dibatasi oleh kurva hiperbola dan garis linier: $y=x$, $y=3x$, $xy=1$, dan $xy=3$. (Petunjuk: Gunakan transformasi variabel $u=x/y$ dan $v=xy$).

## Hint

With $u=x/y$ and $v=xy$ we get $x=\sqrt{uv}$ and $y=\sqrt{v/u}$, and the four boundary curves become $u=1$, $u=1/3$, $v=1$, $v=3$.

## Solution

From $u=x/y$ and $v=xy$,

$$x=\sqrt{uv},\qquad y=\sqrt{\frac{v}{u}},$$

and the Jacobian

$$\frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} \frac{1}{2}\sqrt{\frac{v}{u}} & \frac{1}{2}\sqrt{\frac{u}{v}} \\[2pt] -\frac{1}{2}\frac{\sqrt{v}}{u^{3/2}} & \frac{1}{2\sqrt{uv}} \end{vmatrix} = \frac{1}{4u}+\frac{1}{4u} = \frac{1}{2u}.$$

The boundary curves give $u\in[1/3,1]$ and $v\in[1,3]$, and $xy=v$, so

$$\iint_{R}xy\,dA = \int_{1}^{3}\int_{1/3}^{1} v\cdot\frac{1}{2u}\,du\,dv = \frac{1}{2}\Big(\int_{1}^{3}v\,dv\Big)\Big(\int_{1/3}^{1}\frac{du}{u}\Big) = \frac{1}{2}\cdot 4\cdot\ln 3 = \boxed{2\ln 3}$$

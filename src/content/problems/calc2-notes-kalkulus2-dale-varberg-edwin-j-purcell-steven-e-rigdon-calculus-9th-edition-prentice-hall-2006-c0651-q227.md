---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q227"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-sample-test"
question_number: 227
question_label: "Sample Test Problem 18"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q227.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 682)"
rubric_files: []
has_diagram: false
---

## Problem

If $F(u,v)=\tan^{-1}(uv)$, $u=\sqrt{xy}$, and $v=\sqrt{x}-\sqrt{y}$, find $\partial F/\partial x$ and $\partial F/\partial y$ in terms of $u$, $v$, $x$, and $y$.

## Hint

Use $F_u=\frac{v}{1+u^{2}v^{2}}$, $F_v=\frac{u}{1+u^{2}v^{2}}$, $u_x=\frac{u}{2x}$, $u_y=\frac{u}{2y}$, $v_x=\frac{1}{2\sqrt{x}}$, $v_y=-\frac{1}{2\sqrt{y}}$.

## Solution

Since $F_u=\dfrac{v}{1+u^{2}v^{2}}$ and $F_v=\dfrac{u}{1+u^{2}v^{2}}$, the chain rule gives

$$\frac{\partial F}{\partial x}=F_u\frac{\partial u}{\partial x}+F_v\frac{\partial v}{\partial x}=\frac{1}{1+u^{2}v^{2}}\left(v\cdot\frac{u}{2x}+u\cdot\frac{1}{2\sqrt{x}}\right)=\frac{u}{2(1+u^{2}v^{2})}\left(\frac{v}{x}+\frac{1}{\sqrt{x}}\right).$$

Similarly,

$$\frac{\partial F}{\partial y}=F_u\frac{\partial u}{\partial y}+F_v\frac{\partial v}{\partial y}=\frac{1}{1+u^{2}v^{2}}\left(v\cdot\frac{u}{2y}+u\cdot\left(-\frac{1}{2\sqrt{y}}\right)\right)=\frac{u}{2(1+u^{2}v^{2})}\left(\frac{v}{y}-\frac{1}{\sqrt{y}}\right).$$

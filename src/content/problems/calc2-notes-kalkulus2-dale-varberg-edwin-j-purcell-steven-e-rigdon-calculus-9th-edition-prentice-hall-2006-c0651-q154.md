---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q154"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 154
question_label: "12.8 Exercise 54"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q154.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 675)"
rubric_files: []
has_diagram: false
---

## Problem

54. Let three arms of lengths $6$, $8$, and $10$ emanate from $N$, as shown in Figure 7. Let $K(\alpha,\beta)$ and $L(\alpha,\beta)$ denote the area and perimeter, respectively, of the triangle $ABC$ determined by these arms.

(a) Find formulas for $K(\alpha,\beta)$ and $L(\alpha,\beta)$.

(b) Determine $(\alpha,\beta)$ in $D=\{(\alpha,\beta):0\le\alpha\le\pi,\ 0\le\beta\le\pi\}$ that maximizes $K(\alpha,\beta)$.

(c) Determine $(\alpha,\beta)$ in $D$ that maximizes $L(\alpha,\beta)$.

## Hint

In Figure 7 the arm $NA=6$ and $NB=8$ enclose $\beta$, the arms $NB=8$ and $NC=10$ enclose $\alpha$, and the third sector is $2\pi-\alpha-\beta$. Use $|UV|^{2}=u^{2}+v^{2}-2uv\cos\theta$ and the area sum $\frac12\cdot 6\cdot 8\sin\beta+\frac12\cdot 8\cdot 10\sin\alpha+\frac12\cdot 6\cdot 10\sin(2\pi-\alpha-\beta)$.

## Solution

In Figure 7, $N$ is the common endpoint, $NA=6$, $NB=8$, $NC=10$, with $\angle ANB=\beta$ and $\angle BNC=\alpha$.

(a) The three triangles $NAB$, $NBC$ and $NCA$ tile the triangle when $N$ is inside. The third sector is $2\pi-\alpha-\beta$. Adding the signed areas,
$$K(\alpha,\beta)=\left|24\sin\beta+40\sin\alpha+30\sin(2\pi-\alpha-\beta)\right|=\left|24\sin\beta+40\sin\alpha-30\sin(\alpha+\beta)\right|.$$
By the law of cosines,
$$L(\alpha,\beta)=\sqrt{100-96\cos\beta}+\sqrt{164-160\cos\alpha}+\sqrt{136-120\cos(\alpha+\beta)}.$$

(b) On $D$ the area $K$ is largest at
$$(\alpha,\beta)\approx(1.9524,\ 2.2404),$$
where $K\approx 81.98$. Note that $\alpha+\beta\approx 4.19>\pi$, so $N$ lies inside the triangle there. The boundary of $D$ gives smaller values, for example $K=0$ at $\alpha=\beta=0$.

(c) The perimeter is largest at
$$(\alpha,\beta)\approx(2.2567,\ 1.9606),$$
where $L\approx 41.8647$. On the boundary of $D$ the largest value is about $39.675$, so the maximum is interior. Both answers are obtained numerically, as the critical point solves a trigonometric system with no closed form.

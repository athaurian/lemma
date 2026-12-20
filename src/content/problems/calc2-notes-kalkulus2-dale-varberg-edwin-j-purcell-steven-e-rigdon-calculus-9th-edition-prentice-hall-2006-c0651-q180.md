---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q180"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 180
question_label: "12.9 Exercise 26"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q180.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
has_diagram: false
---

## Problem

26. Find the shape of the triangle of maximum perimeter that can be inscribed in a circle of radius $r$. Hint: Let $\alpha$, $\beta$, and $\gamma$ be as in Figure 7 and reduce the problem to maximizing $P=2r(\sin\alpha/2+\sin\beta/2+\sin\gamma/2)$ subject to $\alpha+\beta+\gamma=2\pi$.

## Hint

Apply Lagrange multipliers to $P=2r\left(\sin\frac{\alpha}{2}+\sin\frac{\beta}{2}+\sin\frac{\gamma}{2}\right)$ with $\alpha+\beta+\gamma=2\pi$. The equations give $\cos\frac{\alpha}{2}=\cos\frac{\beta}{2}=\cos\frac{\gamma}{2}$.

## Solution

In Figure 7 the central angles $\alpha,\beta,\gamma$ subtend the three sides, so $\alpha+\beta+\gamma=2\pi$ and each side is a chord, for example $2r\sin\frac{\alpha}{2}$. Hence
$$P=2r\left(\sin\frac{\alpha}{2}+\sin\frac{\beta}{2}+\sin\frac{\gamma}{2}\right).$$
With $\gamma=2\pi-\alpha-\beta$, Lagrange's equations for $P$ with the constraint $\alpha+\beta+\gamma=2\pi$ are
$$r\left(\cos\frac{\alpha}{2}-\cos\frac{\gamma}{2}\right)=\lambda,\qquad r\left(\cos\frac{\beta}{2}-\cos\frac{\gamma}{2}\right)=\lambda.$$
Therefore $\cos\frac{\alpha}{2}=\cos\frac{\beta}{2}=\cos\frac{\gamma}{2}$. Since $\cos$ is one-to-one on $\left(0,\pi\right)$ (each half angle lies there), $\alpha=\beta=\gamma=\frac{2\pi}{3}$.

The triangle is **equilateral**, with maximum perimeter
$$P=2r\cdot 3\sin\frac{\pi}{3}=3\sqrt3\,r.$$

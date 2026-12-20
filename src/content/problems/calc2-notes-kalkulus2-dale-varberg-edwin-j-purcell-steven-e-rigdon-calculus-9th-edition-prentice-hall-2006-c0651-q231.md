---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q231"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-review-sample-test"
question_number: 231
question_label: "Sample Test Problem 22"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q231.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 682)"
rubric_files: []
has_diagram: false
---

## Problem

A triangle has vertices $A$, $B$, and $C$. The length of the side $c=AB$ is increasing at the rate of $3$ inches per second, the side $b=AC$ is decreasing at $1$ inch per second, and the included angle $\alpha$ is increasing at $0.1$ radian per second. If $c=10$ inches and $b=8$ inches when $\alpha=\pi/6$, how fast is the area changing?

## Hint

$A=\frac{1}{2}bc\sin\alpha$. Differentiate and substitute $b=8$, $c=10$, $\alpha=\pi/6$, $b'=-1$, $c'=3$, $\alpha'=0.1$.

## Solution

With $A=\frac{1}{2}bc\sin\alpha$,
$$\frac{dA}{dt}=\frac{1}{2}\left(b'c\sin\alpha+bc'\sin\alpha+bc\cos\alpha\,\alpha'\right).$$
At $b=8$, $c=10$, $\alpha=\pi/6$:
$$\frac{dA}{dt}=\frac{1}{2}\left((-1)(10)\frac{1}{2}+(8)(3)\frac{1}{2}+(8)(10)\frac{\sqrt{3}}{2}(0.1)\right) =\frac{1}{2}\left(-5+12+4\sqrt{3}\right).$$
Hence
$$\frac{dA}{dt}=\frac{7}{2}+2\sqrt{3}\approx 6.96\ \text{square inches per second}.$$

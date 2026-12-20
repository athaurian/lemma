---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q454"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps124"
question_number: 26
question_label: "12.4 Exercise 26"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q454.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 650 / book p. 641)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find all values of $\mathbf{c}$ that satisfy the Mean Value Theorem for Several Variables (see Problem 24) for the function $f(x,y) = \sqrt{4-x^2}$ where $\mathbf{a} = \langle 0,0\rangle$ and $\mathbf{b} = \langle 2,6\rangle$.

## Hint

Points of the segment are $\mathbf{c} = (2t,6t)$. Note that $f$ does not depend on $y$.

## Solution

$f(\mathbf{a}) = 2$ and $f(\mathbf{b}) = 0$, so $f(\mathbf{b})-f(\mathbf{a}) = -2$. For $\mathbf{c} = (2t,6t)$, $0<t<1$:

$$\nabla f(\mathbf{c}) = \left(-\frac{2t}{\sqrt{4-4t^2}},\, 0\right),$$

and $(\mathbf{b}-\mathbf{a}) = (2,6)$, so the theorem requires

$$-\frac{4t}{\sqrt{4-4t^2}} = -2 \implies 2t = \sqrt{4-4t^2} \implies 4t^2 = 4-4t^2 \implies t^2 = \frac{1}{2}.$$

With $0<t<1$, $t = \frac{1}{\sqrt{2}}$, hence

$$\mathbf{c} = \left(\sqrt{2},\, 3\sqrt{2}\right).$$

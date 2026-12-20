---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q746
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.7"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps27
question_number: 46
question_label: '46'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 144 / book p. 135)"
has_diagram: false
---

## Problem

46. A particle of mass $m$ moves along the $x$-axis so that its position $x$ and velocity $v = dx/dt$ satisfy

$$m(v^2 - v_0^2) = k(x_0^2 - x^2)$$

where $v_0$, $x_0$, and $k$ are constants. Show by implicit differentiation that

$$m\frac{dv}{dt} = -kx$$

whenever $v \neq 0$.

## Hint

Differentiate both sides with respect to $t$, remembering that $x$ and $v$ depend on $t$ and that $dx/dt = v$.

## Solution

Differentiate both sides with respect to $t$, using the Chain Rule:

$$m \cdot 2v\frac{dv}{dt} = k\left(-2x\frac{dx}{dt}\right).$$

Since $\dfrac{dx}{dt} = v$, this is

$$2mv\frac{dv}{dt} = -2kxv.$$

Whenever $v \neq 0$, divide both sides by $2v$:

$$m\frac{dv}{dt} = -kx.$$

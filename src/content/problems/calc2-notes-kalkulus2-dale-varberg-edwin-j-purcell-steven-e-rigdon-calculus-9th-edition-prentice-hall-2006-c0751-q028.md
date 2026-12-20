---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q028"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 28
question_label: "14.3 Exercise 28"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q028.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

[C] The distance from the earth (mass $m$) to the sun (mass $M$) varies from a maximum (aphelion) of 152.1 million kilometers to a minimum (perihelion) of 147.1 million kilometers. Assume that Newton's Inverse Square Law $\mathbf{F} = -GMm\mathbf{r}/\|\mathbf{r}\|^3$ holds, with $G = 6.67 \times 10^{-11}$ newton-meter$^2$/kilogram$^2$, $M = 1.99 \times 10^{30}$ kilograms, and $m = 5.97 \times 10^{24}$ kilograms. How much work does $\mathbf{F}$ do in moving the earth in each case?
(a) From aphelion to perihelion
(b) Around a complete orbit

## Hint

With $r = \|\mathbf{r}\|$, a potential is $f = GMm/r$. The work is the drop in $f$ from the larger radius to the smaller one.

## Solution

Since $\mathbf{F} = -GMm\mathbf{r}/r^3$ and $\nabla(1/r) = -\mathbf{r}/r^3$, the function
$$f(\mathbf{r}) = \frac{GMm}{r}$$
is a potential, because $\nabla f = -GMm\mathbf{r}/r^3 = \mathbf{F}$.

(a) With $r_1 = 1.521\times 10^{11}$ m (aphelion) and $r_2 = 1.471\times 10^{11}$ m (perihelion),
$$W = f(r_2) - f(r_1) = GMm\left(\frac{1}{r_2} - \frac{1}{r_1}\right).$$
Using $GMm = (6.67\times10^{-11})(1.99\times10^{30})(5.97\times10^{24}) \approx 7.92\times10^{44}$,
$$W \approx 7.92\times10^{44}\left(\frac{1}{1.471\times10^{11}} - \frac{1}{1.521\times10^{11}}\right) \approx \boxed{1.77\times10^{32}\text{ J}}.$$

(b) Around a complete orbit the position returns to its starting point, so the line integral over the closed path is zero: $W = \boxed{0}$.

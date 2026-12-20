---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q350"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 44
question_label: "44"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q350.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 346)"
rubric_files: []
has_diagram: false
---

## Problem

Let $f(x) = \frac{ax + b}{cx + d}$ and assume $bc - ad \ne 0$.

(a) Find the formula for $f^{-1}(x)$.

(b) Why is the condition $bc - ad \ne 0$ needed?

(c) What condition on $a$, $b$, $c$, and $d$ will make $f = f^{-1}$?

## Hint

Solve $y = \frac{ax+b}{cx+d}$ for $x$. For (b) note what happens when $ad = bc$. For (c) set $f(f(x)) = x$ or compare $f$ with the formula from (a).

## Solution

(a) Set $y = \frac{ax + b}{cx + d}$ and clear the denominator:
$$ycx + yd = ax + b, \qquad x(yc - a) = b - yd, \qquad x = \frac{b - dy}{cy - a}.$$
Hence
$$f^{-1}(x) = \frac{b - dx}{cx - a}.$$

(b) If $bc - ad = 0$, that is $ad = bc$, then $(a, b)$ is proportional to $(c, d)$ (say $a = kc$ and $b = kd$), and then
$$f(x) = \frac{k(cx + d)}{cx + d} = k$$
is constant, so it cannot be one-to-one and has no inverse. Equivalently, $ad - bc$ is the determinant of $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$, and $bc - ad \ne 0$ says the two rows are not proportional. Note also that the formula in (a) has denominator $cx - a$, which is identically zero exactly when the numerator is, namely when $ad = bc$.

(c) Set $f = f^{-1}$, comparing $\frac{ax+b}{cx+d}$ with $\frac{b-dx}{cx-a}$. Cross-multiplying and comparing coefficients of $x^2$, $x$ and $1$ gives
$$c(a + d) = 0, \qquad a^2 = d^2, \qquad b(a + d) = 0.$$
When $c \ne 0$ the first equation forces $a + d = 0$, and then the other two equations also follow. In the other direction, if $d = -a$ then
$$f^{-1}(x) = \frac{b + ax}{cx - a} = \frac{ax + b}{cx - a} = f(x).$$
So the condition is $a + d = 0$, that is $d = -a$. When $c = 0$, the degenerate case $a = d$ and $b = 0$ also occurs, and then $f$ is the identity.

$$\boxed{f^{-1}(x) = \frac{b - dx}{cx - a}, \quad bc - ad \ne 0 \text{ keeps } f \text{ nonconstant}, \quad f = f^{-1} \text{ when } a + d = 0}$$

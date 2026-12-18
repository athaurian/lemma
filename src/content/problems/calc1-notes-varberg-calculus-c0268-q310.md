---
id: "calc1-notes-varberg-calculus-c0268-q310"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 59
question_label: "59"
language: "en"
topics:
  - "definite-integrals"
  - "integral-applications"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 313 / book p. 308)"
audit_notes:
  - "Figure 12 is a vector drawing and is not reproduced."
references:
  - kind: section
    label: Section 1.3
    source: Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 22
    excerpt: "Section 1.3 The Rectangular Coordinate System ■ EXAMPLE 1 Find the distance between a2 + b2 \x04 c2"
  - kind: figure
    label: Figure 12
    source: Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 313

---

## Problem

Complete the generalization of the Pythagorean Theorem begun in Problem 59 of Section 1.3 by showing that $A+B = C$ in Figure 12, these being the areas of similar regions built on the two legs and the hypotenuse of a right triangle.

(a) Convince yourself that similarity means

$$g(x) = f\left(\frac{a}{c}x\right) \quad \text{and} \quad h(x) = f\left(\frac{b}{c}x\right).$$

(b) Show that $\int_0^a g(x)\,dx+\int_0^b h(x)\,dx = \int_0^c f(x)\,dx$.

## Hint

For similar regions the horizontal and vertical scales agree: a region scaled by the factor $a/c$ has $g(x) = \frac{a}{c}f\left(\frac{c}{a}x\right)$, and its area is $(a/c)^2$ times the area of the original.

## Solution

(a) The region built on the leg $a$ is similar to the region built on the hypotenuse $c$ with scale factor $a/c$, so both its width and its height are scaled by $a/c$. In terms of the height function this is

$$g(x) = \frac{a}{c}\,f\left(\frac{c}{a}x\right),$$

and likewise $h(x) = \frac{b}{c}\,f\left(\frac{c}{b}x\right)$.

(b) By the substitution $u = \frac{c}{a}x$,

$$\int_0^a g(x)\,dx = \frac{a}{c}\int_0^a f\left(\frac{c}{a}x\right)dx = \left(\frac{a}{c}\right)^2\int_0^c f(u)\,du = \left(\frac{a}{c}\right)^2 C.$$

Similarly $\int_0^b h(x)\,dx = \left(\frac{b}{c}\right)^2 C$. Adding,

$$A+B = \frac{a^2+b^2}{c^2}\,C = C$$

by the Pythagorean Theorem $a^2+b^2 = c^2$.

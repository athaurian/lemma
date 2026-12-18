---
id: "calc1-notes-varberg-calculus-c0329-q31"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.1"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 42
question_label: "6.1 Exercise 42"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 334)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: figure
    label: Figure 13
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 334

---

## Problem

Prove Cavalieri's Principle. (Bonaventura Cavalieri (1598-1647) developed this principle in 1635.) If two regions have the same height at every $x$ in $[a,b]$, then they have the same area (see Figure 13).

## Hint

Express each area as a definite integral of its height function and compare the integrands.

## Solution

Let the two regions be $R_1$ and $R_2$, both lying over $[a,b]$, with heights at $x$ equal to $h_1(x)$ and $h_2(x)$ measured above the $x$-axis. The hypothesis is $h_1(x) = h_2(x)$ for every $x \in [a,b]$; call this common value $h(x)$.

Assume the regions are of the type for which area is given by the definite integral of the height (as in Section 6.1, by the slice-approximate-integrate definition). Then
$$\operatorname{area}(R_1) = \int_a^b h_1(x)\,dx = \int_a^b h(x)\,dx = \int_a^b h_2(x)\,dx = \operatorname{area}(R_2).$$
The two areas are equal because they are the same definite integral.

Remarks. (i) The argument only needs $h_1 = h_2$ almost everywhere for continuous heights, but the stated hypothesis is pointwise equality, which is stronger. (ii) The same principle for volumes says that if two solids have equal cross-sectional areas at every height, their volumes are equal, since $V = \int A(y)\,dy$ (Problem 42 of Section 6.2).

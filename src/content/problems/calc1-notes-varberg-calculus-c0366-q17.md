---
id: "calc1-notes-varberg-calculus-c0366-q17"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 17
question_label: "6.6 Exercise 17"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q17.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 362)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: figure
    label: Figure 16
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 362

---

## Problem

For each homogeneous lamina $R_1$ and $R_2$ shown in Figure 16, find $m$, $M_y$, $M_x$, $\bar{x}$, and $\bar{y}$.

## Hint

Figure 16 shows $R_1$ as the triangle $(0,0),(1,1),(1,0)$ and $R_2$ as the rectangle $(1,0),(1,1),(3,1),(3,0)$. For a homogeneous lamina of density $\delta$, $m = \delta A$ and $(M_y, M_x) = m(\bar{x},\bar{y})$.

## Solution

For a homogeneous lamina of density $\delta$ the mass is $\delta$ times the area and the moments are the mass times the centroid coordinates.

$R_1$ is the triangle with vertices $(0,0)$, $(1,1)$, $(1,0)$: $A_1 = 1/2$ and its centroid is $(\bar{x},\bar{y}) = (2/3, 1/3)$. Hence
$$m_1 = \boxed{\frac{\delta}{2}}, \qquad M_y = \boxed{\frac{\delta}{3}}, \qquad M_x = \boxed{\frac{\delta}{6}}, \qquad \bar{x} = \boxed{\frac{2}{3}}, \qquad \bar{y} = \boxed{\frac{1}{3}}.$$

$R_2$ is the rectangle with vertices $(1,0)$, $(1,1)$, $(3,1)$, $(3,0)$: $A_2 = 2$ and its centroid is $(2, 1/2)$. Hence
$$m_2 = \boxed{2\delta}, \qquad M_y = \boxed{4\delta}, \qquad M_x = \boxed{\delta}, \qquad \bar{x} = \boxed{2}, \qquad \bar{y} = \boxed{\frac{1}{2}}.$$

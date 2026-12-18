---
id: "calc1-notes-varberg-calculus-c0431-q118"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 118
question_label: "Problem Set 8.3 #27"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integral-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 448)"
rubric_files: []
references:
  - kind: example
    label: Example 3
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 442
    excerpt: ■ EXAMPLE 3 According to Newton’s Figure 1 by the earth on a space capsule is -k>x , where x is the distance (in miles, for instance) from the capsule to the center of the earth (Figure 2). The force F(x) required to lift the capsule is therefore F1x2 = k>x2. How much work is done in propelling a 1000-pound capsule out of the earth’s gravitational field?
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Suppose that Newton's law for the force of gravity had the form $-k/x$ rather than $-k/x^2$ (see Example 3). Show that it would then be impossible to send anything out of the earth's gravitational field.

## Hint

The work needed to escape is $\int_R^{\infty}\frac{k}{x}dx$; show it is infinite.

## Solution

The work required to move from the earth's surface (radius $R$) to infinity against a force $F(x)=k/x$ is

$$W=\int_R^{\infty}\frac{k}{x}dx=k\lim_{b\to\infty}\ln\frac{b}{R}=\boxed{\infty}.$$

Since infinitely much work would be required, nothing could escape the field. (With the inverse-square law the work $\int_R^\infty k/x^2\,dx=k/R$ is finite, which is why escape is possible.)

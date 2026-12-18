---
id: "calc1-notes-varberg-calculus-c0431-q119"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 119
question_label: "Problem Set 8.3 #28"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integral-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q119.py"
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

If a 1000-pound capsule weighs only 165 pounds on the moon (radius 1080 miles), how much work is done in propelling this capsule out of the moon's gravitational field (see Example 3)?

## Hint

The force is $F(x)=k/x^2$; use $F(1080)=165$ to find $k$, then compute $\int_{1080}^{\infty}F(x)\,dx$.

## Solution

With $F(x)=\dfrac{k}{x^2}$ and $F(1080)=165$, we get $k=165\cdot 1080^2$. The work is

$$W=\int_{1080}^{\infty}\frac{k}{x^2}dx=\frac{k}{1080}=165\cdot 1080=\boxed{178200}\ \text{mile-pounds}.$$

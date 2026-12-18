---
id: "calc1-notes-varberg-calculus-c0431-q042"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 42
question_label: "Problem Set 8.1 #42"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 435)"
rubric_files: []
references:
  - kind: section
    label: Section 3.11
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 186
    excerpt: Section 3.11 Differentials and Approximations Distinguish between Derivatives and Differentials
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Use the concept of the linear approximation to a function (Section 3.11) to explain the geometric interpretation of l'Hôpital's Rule in the marginal box next to Theorem A.

## Hint

Write the linear approximations of $f$ and $g$ at $a$ and compare the graphs with the tangent lines.

## Solution

Near $x=a$, the linear approximations of $f$ and $g$ are

$$f(x)\approx f(a)+f'(a)(x-a),\qquad g(x)\approx g(a)+g'(a)(x-a).$$

When $f(a)=g(a)=0$ (the $0/0$ case), these reduce to $f(x)\approx f'(a)(x-a)$ and $g(x)\approx g'(a)(x-a)$. Geometrically, the graph of each function is almost its tangent line at $a$, so on a small interval the two curves are nearly straight lines through $(a,0)$ with slopes $f'(a)$ and $g'(a)$. The quotient $f(x)/g(x)$ is the ratio of the vertical distances from those lines at the same $x$, and that ratio tends to the ratio of the slopes, $f'(a)/g'(a)$. l'Hôpital's Rule says exactly that this ratio of slopes is the limit of the ratio of the functions. The same picture applies to the $\infty/\infty$ case, where both lines are nearly vertical and their slopes govern how fast each function grows.

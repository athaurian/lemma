---
id: "calc1-notes-varberg-calculus-c0399-q173"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.7"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-7"
question_number: 28
question_label: "28"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)"
rubric_files: []
has_diagram: false
references:
  - kind: example
    label: Example 1
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 416
    excerpt: ■ EXAMPLE 1 Solve sin 3x + y = x dx x2 SOLUTION Our integrating factor is e 1P1x2 dx = e 112>x2 dx = e2 lnƒ x ƒ = eln x = x2 2 (We have taken the arbitrary constant from the integration 1 P1x2 dx to be 0. The choice for the constant does not affect the answer as long as you use the same expression in both occurrences of 1 P(x) dx. See Problems 27 and 28.) Multiplying both sides of the original equation by x2, we obtain x2

---

## Problem

Multiply both sides of the equation $\frac{dy}{dx}+P(x)y = Q(x)$ by the factor $e^{\int P(x)dx+C}$. (a) Show that $e^{\int P(x)dx+C}$ is an integrating factor for every value of $C$. (b) Solve the resulting equation for $y$, and show that it agrees with the general solution given before Example 1.

## Hint

$e^{\int P\,dx+C} = e^C e^{\int P\,dx}$.

## Solution

(a) Multiplying by $e^C e^{\int P\,dx}$ gives $e^C\left(ye^{\int P\,dx}\right)^{\prime} = e^C e^{\int P\,dx}Q$, which is again a derivative of a product for every $C$. (b) $ye^{\int P\,dx} = \int Qe^{\int P\,dx}dx+K$, so $y = \boxed{e^{-\int P\,dx}\left(\int Qe^{\int P\,dx}dx+K\right)}$, the same general solution as before (with $K$ absorbing the $e^C$).

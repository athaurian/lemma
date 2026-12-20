---
id: "calc2-worksheet-ik22-classparticipation2-abbilhaidarfarraszulfikar-q01"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Worksheet Calculus 2 - ik22 classparticipation2-abbilhaidarfarraszulfikar"
paper_slug: "calc2-worksheet-ik22-classparticipation2-abbilhaidarfarraszulfikar"
question_number: 1
question_label: "15"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-worksheet-ik22-classparticipation2-abbilhaidarfarraszulfikar-q01.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/ClassParticipation2_AbbilhaidarFarrasZulfikar.jpeg (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Handwritten student worksheet: a single scanned page holding the problem statements and the student's worked solutions."
  - "No academic year or term is printed on the page. Both are Unknown."
  - "The handwritten final answer is 1/24 and agrees with the SymPy check."
---

## Problem

Indeterminate Forms

15\. $\lim_{x \to 0} \dfrac{\cos x - 1 + \frac{1}{2}x^{2}}{x^{4}}$

## Hint

Substituting $x = 0$ gives the indeterminate form $\frac{0}{0}$. Apply L'Hôpital's rule repeatedly, or expand $\cos x$ in a Taylor series around $0$.

## Solution

At $x = 0$ the numerator is $\cos 0 - 1 + 0 = 0$ and the denominator is $0$, which means the limit has the indeterminate form $\frac{0}{0}$ and L'Hôpital's rule applies. Differentiating numerator and denominator once,

$$\lim_{x \to 0} \frac{\cos x - 1 + \frac{1}{2}x^{2}}{x^{4}} = \lim_{x \to 0} \frac{-\sin x + x}{4x^{3}}.$$

The right side is again $\frac{0}{0}$, so differentiate again:

$$= \lim_{x \to 0} \frac{-\cos x + 1}{12x^{2}}.$$

Since the ratio is still $\frac{0}{0}$, apply the rule a third time:

$$= \lim_{x \to 0} \frac{\sin x}{24x}.$$

One more application gives

$$= \lim_{x \to 0} \frac{\cos x}{24} = \frac{\cos 0}{24} = \frac{1}{24}.$$

As a cross-check, $\cos x = 1 - \frac{x^{2}}{2} + \frac{x^{4}}{24} - \cdots$ makes the numerator $\frac{x^{4}}{24} - \cdots$, and dividing by $x^{4}$ gives the same limit $\frac{1}{24}$.
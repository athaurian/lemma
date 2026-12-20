---
id: "calc2-worksheet-ik22-classparticipation2-abbilhaidarfarraszulfikar-q02"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Worksheet Calculus 2 - ik22 classparticipation2-abbilhaidarfarraszulfikar"
paper_slug: "calc2-worksheet-ik22-classparticipation2-abbilhaidarfarraszulfikar"
question_number: 2
question_label: "11"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-worksheet-ik22-classparticipation2-abbilhaidarfarraszulfikar-q02.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/ClassParticipation2_AbbilhaidarFarrasZulfikar.jpeg (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Handwritten student worksheet: a single scanned page holding the problem statements and the student's worked solutions."
  - "No academic year or term is printed on the page. Both are Unknown."
  - "The handwritten final answer is 0 and agrees with the SymPy check."
---

## Problem

Improper Integral

11\. $\int_{-\infty}^{\infty} x e^{-x^{2}} \, dx$

## Hint

Split the integral at $0$ and treat each side as a limit. The substitution $u = -x^{2}$ produces an elementary antiderivative.

## Solution

Because both limits of integration are infinite, write the integral as two limits, splitting at $0$:

$$\int_{-\infty}^{\infty} x e^{-x^{2}} \, dx = \lim_{a \to -\infty} \int_{a}^{0} x e^{-x^{2}} \, dx + \lim_{b \to \infty} \int_{0}^{b} x e^{-x^{2}} \, dx.$$

With $u = -x^{2}$ and $du = -2x \, dx$, which gives $x \, dx = -\frac{1}{2} du$,

$$\int x e^{-x^{2}} \, dx = -\frac{1}{2} e^{-x^{2}} + C.$$

Therefore

$$\int_{a}^{0} x e^{-x^{2}} \, dx = \left[-\frac{1}{2} e^{-x^{2}}\right]_{a}^{0} = -\frac{1}{2} + \frac{1}{2} e^{-a^{2}}$$

and

$$\int_{0}^{b} x e^{-x^{2}} \, dx = \left[-\frac{1}{2} e^{-x^{2}}\right]_{0}^{b} = -\frac{1}{2} e^{-b^{2}} + \frac{1}{2}.$$

Since $e^{-a^{2}} \to 0$ as $a \to -\infty$ and $e^{-b^{2}} \to 0$ as $b \to \infty$,

$$\int_{-\infty}^{\infty} x e^{-x^{2}} \, dx = -\frac{1}{2} + \frac{1}{2} = 0.$$

Since both one-sided limits exist, the improper integral converges. It converges absolutely as well, because $\int_{-\infty}^{\infty} \left| x e^{-x^{2}} \right| \, dx = 2 \int_{0}^{\infty} x e^{-x^{2}} \, dx = 1$. The value $0$ is consistent with the integrand being odd.
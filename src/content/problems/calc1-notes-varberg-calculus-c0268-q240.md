---
id: "calc1-notes-varberg-calculus-c0268-q240"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 71
question_label: "71"
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 305 / book p. 300)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 810, answers to odd-numbered problems)"
audit_notes:
  - "Figure 9 is a vector drawing and is not reproduced."
references:
  - kind: figure
    label: Figure 9
    source: Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 305

---

## Problem

We claim that

$$\int_a^b x^n\,dx + \int_{a^n}^{b^n} y^{1/n}\,dy = b^{n+1}-a^{n+1}.$$

(a) Use Figure 9 to justify this by a geometric argument.

(b) Prove the result using the Second Fundamental Theorem of Calculus.

(c) Show that $A_n = nB_n$.

## Hint

The two integrals are the areas under $y = x^n$ and beside it up to the inverse curve, which together fill the region between two rectangles. For (c), compute both with the power rule.

## Solution

(a) In Figure 9, the region under $y = x^n$ from $a$ to $b$ has area $A_n$, and the complementary region from $y = a^n$ to $b^n$ has area $B_n$. Together they fill the difference of the rectangles $[0,b]\times[0,b^n]$ and $[0,a]\times[0,a^n]$, of area $b^{n+1}-a^{n+1}$.

(b) By the Second Fundamental Theorem of Calculus,

$$\int_a^b x^n dx = \frac{b^{n+1}-a^{n+1}}{n+1}, \qquad \int_{a^n}^{b^n} y^{1/n}dy = \frac{n}{n+1}\left(b^{n+1}-a^{n+1}\right).$$

Adding the two expressions gives $b^{n+1}-a^{n+1}$.

(c) The two values are in ratio $n$, that is, $B_n = nA_n$ with $A_n$ the area under the curve (the labels are interchanged in the figure).

## Rubric Notes

Official answer key: the identity holds, and the two areas satisfy the ratio $n$.

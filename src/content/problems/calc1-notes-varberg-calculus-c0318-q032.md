---
id: "calc1-notes-varberg-calculus-c0318-q032"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals - Problem Set 5.6 (Numerical Integration)"
paper_slug: "varberg-calculus-5-6"
question_number: 32
question_label: "28"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0318-q032.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 323)"
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: true
diagram_fallback: false
has_illegible: false
audit_notes:
  - "Figure 7 prints ten widths, giving an odd number (nine) of 3-ft subintervals, so the Parabolic Rule cannot be applied in one pass; the solution uses Simpson's 3/8 rule followed by Simpson's 1/3 rule."
  - "The pool outline extends slightly past the last measured width, which the figure does not quantify; the computation uses the printed measurements."
references:
  - kind: figure
    label: Figure 7
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 323

---

## Problem

28. Use the Parabolic Rule to approximate the amount of water required to fill a pool shaped like Figure 7 to a depth of 6 feet. All dimensions are in feet.

![Top view of the pool with widths in feet measured at 3-foot intervals](/diagrams/calc1-notes-varberg-calculus-c0318-q032-fig1.svg)

## Hint

Read the widths at 3-foot intervals from the figure, apply the Parabolic Rule to the surface area, then multiply by the 6-foot depth.

## Solution

The widths at 3-foot intervals are

$$23,\ 24,\ 23,\ 21,\ 18,\ 15,\ 12,\ 11,\ 10,\ 8.$$

There are nine subintervals, an odd number, so the Parabolic Rule is applied in two blocks: Simpson's $3/8$ rule on the first three subintervals and Simpson's $1/3$ rule on the remaining six. With $h = 3$,

$$A \approx \frac{3h}{8}\left[f_0+3f_1+3f_2+f_3\right] + \frac{h}{3}\left[f_3+4f_4+2f_5+4f_6+2f_7+4f_8+f_9\right]$$

$$= \frac{9}{8}\left[23+72+69+21\right] + 1\cdot\left[21+72+30+48+22+40+8\right] = 208.125 + 241 = 449.125.$$

The volume is therefore

$$V = 6A \approx 6\cdot 449.125 = \boxed{2694.75} \text{ cubic feet}.$$

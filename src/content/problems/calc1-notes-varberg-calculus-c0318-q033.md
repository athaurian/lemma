---
id: "calc1-notes-varberg-calculus-c0318-q033"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals - Problem Set 5.6 (Numerical Integration)"
paper_slug: "varberg-calculus-5-6"
question_number: 33
question_label: "29"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0318-q033.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 323)"
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: true
diagram_fallback: false
has_illegible: false
audit_notes: []
references:
  - kind: figure
    label: Figure 8
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 323

---

## Problem

29. Figure 8 shows the depth in feet of the water in a river measured at 20-foot intervals across the width of the river. If the river flows at 4 miles per hour, how much water (in cubic feet) flows past the place where these measurements were taken in one day? Use the Parabolic Rule.

![River cross-section with depths in feet at 20-foot intervals](/diagrams/calc1-notes-varberg-calculus-c0318-q033-fig1.svg)

## Hint

First compute the cross-sectional area with the Parabolic Rule; then multiply by the distance the water travels in a day.

## Solution

The depths at 20-foot intervals are $7, 12, 18, 20, 20, 17, 10$ (seven measurements, six subintervals). By the Parabolic Rule the cross-sectional area is

$$A \approx \frac{20}{3}\left[7 + 4(12) + 2(18) + 4(20) + 2(20) + 4(17) + 10\right] = \frac{20}{3}(289) = \frac{5780}{3} \text{ square feet}.$$

In one day the water travels

$$4\ \text{mi/h}\cdot 5280\ \text{ft/mi}\cdot 24\ \text{h} = 506{,}880\ \text{ft}.$$

So the volume is

$$V = A\cdot 506{,}880 = \frac{5780}{3}\cdot 506{,}880 = \boxed{976{,}588{,}800}\ \text{cubic feet}.$$

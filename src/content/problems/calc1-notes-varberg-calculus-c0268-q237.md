---
id: "calc1-notes-varberg-calculus-c0268-q237"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 68
question_label: "68"
language: "en"
topics:
  - "definite-integrals"
  - "integral-applications"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 305 / book p. 300)"
audit_notes:
  - "Figure 7 is a vector drawing and is not reproduced."
references:
  - kind: figure
    label: Figure 7
    source: Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 305

---

## Problem

Figure 7 shows the rate of oil consumption in million barrels per year for the United States from 1973 to 2003. Approximately how many barrels of oil were consumed between 1990 and 2000?

## Hint

The consumption is the area under the rate curve between the years 1990 and 2000, that is, $\int_{1990}^{2000} r(t)\,dt$.

## Solution

Approximating the area under the curve of Figure 7 between 1990 and 2000 gives the oil consumed in those years in millions of barrels:

$$\int_{1990}^{2000} r(t)\,dt \approx \sum_{k=1990}^{1999} r(k)\cdot 1\ \text{million barrels}.$$

The graph is not reproduced here, so the height at each year cannot be read and the numerical total cannot be stated.

---
id: calc1-slides-08-aplikasi-integral-q05
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: 'Contoh 2 Luas Daerah di Antara Dua Kurva: Pengirisan Mendatar'
paper_slug: calc1-slides-08-aplikasi-integral
question_number: 5
question_label: Contoh 2
points: null
language: id
topics:
- integral-applications
- definite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-08-aplikasi-integral-q05.py
source_files:
- calc_01/slides/08_aplikasi_integral.pdf (p. 13-14)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The example spans two slides. The solution continues on page 14, where the final area is a raster image.
- Worked example from the slide deck. The solution here was re-derived and checked with SymPy because the slide's final computation is not in the text layer.
- The slide prints no academic year or term, so both fields are Unknown.
duplicate_of: null
also_appeared_in:
- calc1-slides-08-aplikasi-integral-q04
---

## Problem

Carilah luas daerah di antara kurva $y^2 = 4x$ dan $4x - 3y = 4$.

## Hint

The natural slices are horizontal. Solve each equation for $x$ as a function of $y$, find the intersection heights, and integrate right boundary minus left boundary.

## Solution

From $4x - 3y = 4$ we get $x = \frac{3y + 4}{4}$, and $y^2 = 4x$ gives $x = \frac{y^2}{4}$. The curves meet where

$$\frac{y^2}{4} = \frac{3y + 4}{4} \quad\Longleftrightarrow\quad y^2 - 3y - 4 = 0 \quad\Longleftrightarrow\quad y = 4 \text{ or } y = -1.$$

Between these heights the line is the right boundary, for example at $y = 0$ it gives $x = 1$ while the parabola gives $x = 0$. Slicing horizontally,

$$A = \int_{-1}^{4}\left(\frac{3y + 4}{4} - \frac{y^2}{4}\right)dy = \frac{1}{4}\left[\frac{3y^2}{2} + 4y - \frac{y^3}{3}\right]_{-1}^{4}.$$

At $y = 4$ the bracket is $24 + 16 - \frac{64}{3} = \frac{56}{3}$, and at $y = -1$ it is $\frac{3}{2} - 4 + \frac{1}{3} = -\frac{13}{6}$. Therefore

$$A = \frac{1}{4}\left(\frac{56}{3} + \frac{13}{6}\right) = \frac{1}{4}\cdot\frac{125}{6} = \frac{125}{24}.$$

The area is $\boxed{\frac{125}{24}}$ square units.

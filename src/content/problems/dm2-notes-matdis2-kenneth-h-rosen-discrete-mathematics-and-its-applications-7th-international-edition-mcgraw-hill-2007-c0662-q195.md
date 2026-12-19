---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q195"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.4 Exercises (Connectivity)"
paper_slug: "rosen-dm-7e-s10.4"
question_number: 14
question_label: "10.4 Exercise 14"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q195.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 711)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome raster crop of the source page (diagram fallback)."
---
## Problem

Find the strongly connected components of each of these graphs.

![Three directed graphs labelled a, b and c](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q195-fig1-fallback.png)

## Hint

Two vertices belong to the same component exactly when a directed path leads from each one to the other. Work out which vertices lie on common directed cycles.

## Solution

a) $\{a, b, e\}$, $\{c\}$, $\{d\}$. The cycle $a \to e \to b \to a$ makes $a$, $b$, and $e$ mutually reachable. Nothing reaches $d$, and no arc leaves $c$, so $d$ and $c$ each form a component alone.

b) $\{a\}$, $\{b\}$, $\{c, d, e\}$, $\{f\}$. The cycle $c \to d \to e \to c$ makes $c$, $d$, and $e$ mutually reachable. From $a$ and $b$ every path ends at the sink $f$, and $f$ has no outgoing arc, so $a$, $b$, and $f$ are each alone.

c) $\{a, b, h, i\}$, $\{c\}$, $\{d\}$, $\{e\}$, $\{f\}$, $\{g\}$. The cycle $i \to a \to b \to h \to i$ makes $a$, $b$, $h$, and $i$ mutually reachable. Every path starting at $c$, $d$, $f$ or $g$ ends at the sink $e$, and no arc leaves $e$, so none of these vertices lies on a directed cycle and each is a strongly connected component by itself.

---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q18"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 39
question_label: "39"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 712)"
rubric_files: []
has_diagram: true
diagram_fallback: true
has_illegible: false
audit_notes:
  - "The source figure is a hand-drawn city-network map, so it is kept as a monochrome raster crop instead of TikZ."
---

## Problem

A communications link in a network should be provided with a backup link if its failure makes it impossible for some message to be sent. For each of the communications networks shown here in (a) and (b), determine those links that should be backed up.

![The two communications networks of Exercise 39, with cities as vertices](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q18-fig1-fallback.png)

## Hint

A link needs a backup exactly when it is a bridge: removing it disconnects the network.

## Solution

A link whose failure makes some message impossible is exactly a bridge of the network, so we look for the edges that lie on no cycle.

a) The links are San Francisco-Denver, San Francisco-Los Angeles, Los Angeles-Denver, Denver-Chicago, Chicago-Washington, Chicago-New York, Washington-New York, New York-Boston. The triangle San Francisco-Los Angeles-Denver and the triangle Chicago-Washington-New York contain all but two links, so the ones to back up are $\boxed{\text{Denver-Chicago and New York-Boston}}$.

b) The links are Seattle-Portland, Portland-San Francisco, San Francisco-Salt Lake City, San Francisco-Los Angeles, Los Angeles-Salt Lake City, Salt Lake City-Denver, Denver-Kansas City, Denver-Chicago, Kansas City-Chicago, Kansas City-Atlanta, Chicago-New York, New York-Washington, Washington-Atlanta, New York-Boston, Boston-Burlington, Boston-Bangor. The links on no cycle, which are the ones to back up, are $\boxed{\text{Seattle-Portland, Portland-San Francisco, Salt Lake City-Denver, Boston-New York, Boston-Burlington, Boston-Bangor}}$.

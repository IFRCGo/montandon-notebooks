# Montandon Data Cookbook

Explore disaster records through the IFRC Montandon SpatioTemporal Asset Catalog (STAC) API. The [online cookbook](https://ifrcgo.org/montandon-notebooks/) includes saved results you can read without a token. Expand **Source** to see how a search or figure was made.

[Getting Started](https://ifrcgo.org/montandon-notebooks/getting-started/) · [Open Recipe 1 in Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/01_Getting_Started_Montandon_STAC_API.ipynb) · [Browse the notebooks](book/notebooks/)

## Run Recipes 1–4

These recipes query the [Montandon STAC API](https://montandon-eoapi.ifrc.org/stac). For live searches, sign in to [IFRC GO](https://go.ifrc.org/) and generate a personal Montandon token under **Account → Account Details → External Connections**. See the [Montandon access guide](https://montandondata.org/get-started.html).

Use the masked prompt or provide `MONTANDON_API_TOKEN` through your local environment or Colab Secrets. Keep tokens out of code, outputs and version control.

### Google Colab

1. Choose a Colab link below. On a cookbook recipe page, use **Open in Colab** or the rocket menu beside **Downloads**.
2. To use a saved token, open **Secrets**, add `MONTANDON_API_TOKEN` and enable **Notebook access** for that recipe.
3. Follow **Environment Setup** and select **Runtime → Run all**. Recipe 3 needs the map inputs listed below.

### Run locally

Use Python 3.12+ and Git. Clone the repository and start JupyterLab with [uv](https://docs.astral.sh/uv/).

```bash
git clone https://github.com/IFRCGo/montandon-notebooks.git
cd montandon-notebooks
uv sync
uv run jupyter lab
```

If you use pip, activate a virtual environment in the cloned repository and run these commands instead of the two `uv` commands.

```bash
python -m pip install -r requirements.txt
python -m jupyterlab
```

Open `book/notebooks/01_Getting_Started_Montandon_STAC_API.ipynb` and choose **Run → Run All Cells**. Look for the connection message in Step 2 and a sample of records in Step 4. Each recipe also includes setup instructions for running the downloaded notebook on its own.

### Recipe 3 map inputs

To rebuild the maps, provide `MAPBOX_API_TOKEN` with access to the IFRC basemap. Follow the [IFRC mapping guide](https://go-wiki.ifrc.org/en/user_guide/making_maps_using_mapbox) to find `GO-admin-json/country/Europe`. Place `AUT-country.json`, `CZE-country.json`, `HUN-country.json`, `POL-country.json`, `ROU-country.json` and `SVK-country.json` beside the notebook or upload them to **Files** in Colab.

The saved maps open without your own Mapbox token. Choose **Table** to read the country values for the active filters. The labels show country totals. They do not locate individual events or trace flood boundaries.

### Inspect the results

Recipe 2 exports its filtered records to CSV. Recipes 3 and 4 include figure data tables and write CSVs and PNGs to `recipe3_outputs/` and `recipe4_outputs/`. Recipe 3 also exports its two interactive maps as HTML. Download any files you want to keep before ending a Colab session.

## Notebooks

The [cookbook contents](book/myst.yml) define the reading order. File prefixes are retained for existing links, so Recipe 2 uses `08_Queryables_Deep_Dive.ipynb`.

### Part I — Foundations

| Notebook | What to explore | Run |
|---|---|---|
| [1. Connecting to the STAC API](book/notebooks/01_Getting_Started_Montandon_STAC_API.ipynb) | Connect to the catalogue, search collections and trace a shelter figure to a GDACS record from the 2024 floods in Spain. | [Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/01_Getting_Started_Montandon_STAC_API.ipynb) |
| [2. Queryables & CQL2 Reference](book/notebooks/08_Queryables_Deep_Dive.ipynb) | Look up property descriptions and types, then compare flood, earthquake and displacement searches in the Philippines. | [Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/08_Queryables_Deep_Dive.ipynb) |

### Part II — Data Analysis Recipes

| Notebook | What to explore | Run |
|---|---|---|
| [3. Multi-Source Hazard Analysis](book/notebooks/02_Montandon_data_analysis.ipynb) | Compare provider IDs and explore Storm Boris records on IFRC maps. Switch to a table to see the same filtered values. | [Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/02_Montandon_data_analysis.ipynb) |
| [4. Time-Series Decomposition](book/notebooks/03_Time_Series_Analysis.ipynb) | Compare flood and cyclone starts in South Asia. Separate seasonal variation from trend and check the Bangladesh example. | [Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/03_Time_Series_Analysis.ipynb) |
| [5. EM-DAT People-Impact Analysis](book/notebooks/09_EMDAT_Impact_Analysis.ipynb) | EM-DAT people impact analysis with memory-optimized CSV export | [Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/09_EMDAT_Impact_Analysis.ipynb) |

### Part III — Visualization Recipes

| Notebook | What to explore | Run |
|---|---|---|
| [6. Cyclone Track Animation](book/notebooks/04_Recent_Cyclone_Tracking.ipynb) | Tracking recent cyclone events | [Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/04_Recent_Cyclone_Tracking.ipynb) |
| [7. Earthquake Cluster Maps](book/notebooks/05_Earthquakes_visualization.ipynb) | Interactive earthquake visualization | [Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/05_Earthquakes_visualization.ipynb) |
| [8. Cold-Wave Impact Dashboard](book/notebooks/06_Snow_Cold_Wave_Impact_Analysis.ipynb) | Winter hazard impact analysis | [Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/06_Snow_Cold_Wave_Impact_Analysis.ipynb) |

### Part IV — Advanced Recipes

| Notebook | What to explore | Run |
|---|---|---|
| [9. Cascading-Impact Analysis](book/notebooks/07_cascading_impacts_analysis.ipynb) | Cascading disaster impact analysis | [Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/07_cascading_impacts_analysis.ipynb) |
| [10. Crete Flood from Satellite Imagery](book/notebooks/10_CEMS_Flood_Satellite_Imagery.ipynb) | Crete flood from satellite imagery: extent, depth, land and buildings | [Colab](https://colab.research.google.com/github/IFRCGo/montandon-notebooks/blob/main/book/notebooks/10_CEMS_Flood_Satellite_Imagery.ipynb) |

## Data Sources

The Montandon STAC API aggregates disaster and hazard data from multiple sources:

- **GDACS** - Global Disaster Alert and Coordination System
- **EM-DAT** - Emergency Events Database
- **GLIDE** - Global Library of Insurance Disaster Events
- **DesInventar** - Disaster Inventory System
- **GFD** - Geospatial Facility Database
- **IBTRACS** - International Best Track Archive for Climate Stewardship
- **IDMC** - Internal Displacement Monitoring Centre
- **IFRCEVENT** - IFRC Event Database
- **UNDRR-ISC** - UN Disaster Risk Reduction Registry
- **CEMS** - Copernicus Emergency Management Service

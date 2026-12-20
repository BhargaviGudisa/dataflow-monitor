# DataFlow Monitor

Validate sensor events, quarantine malformed readings and replay corrected batches.

[Open interactive demo](https://bhargavigudisa.github.io/dataflow-monitor/) · [Portfolio](https://bhargavigudisa.github.io/)

![DataFlow Monitor sample run](preview.png)

## Try it

Open **Edit records**, change a sample or add a row, then choose **Run analysis**. Use **Export report** to download the inputs, history and results. Reset restores the fictional sample and clears local history.

Replay uses input order. Only accepted IDs count toward deduplication. Correct a quarantined event in the batch and rerun. Valid temperatures range from −80 to 150 °C.

## Run locally

Use Python 3 for static hosting and Node 24+ for offline reports and tests. No packages or credentials required.

```sh
python -m http.server 8000 --directory public
```

Open http://localhost:8000. In a second terminal run

```sh
node --test
node report.mjs
node report.mjs --history
```

Pass a downloaded JSON file to `node report.mjs path/to/report.json` to recompute from its inputs. Each input row contains strings in this order — Event ID,Sensor,UTC timestamp,Temperature C. The last column of CLI output is the numeric chart or count value.

## Design and limits

```text
Browser editor → engine.mjs → results → localStorage / JSON
JSON or sample → engine.mjs → CLI     → SQLite run history
```

The browser and CLI use the same rules. SQLite stores both inputs and results so runs can be compared offline. Dates are evaluated at run time. Browser edits stay on the device. Use non-sensitive examples only. This is a single-user project with no hosted database, external service connections or access control. The activity log is editable local data.

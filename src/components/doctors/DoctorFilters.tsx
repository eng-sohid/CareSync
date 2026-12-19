import Link from "next/link";
import { Search } from "lucide-react";
import { departments } from "@/lib/departments";

export type Params = Record<string, string | undefined>;

const locations = ["Dhaka", "Chattogram", "Sylhet", "Rajshahi", "Khulna"];
const chipBase =
  "inline-block cursor-pointer rounded-full px-3 py-1.5 text-sm font-medium peer-checked:ring-2 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand";

export default function DoctorFilters({ params }: { params: Params }) {
  return (
    <form
      key={JSON.stringify(params)}
      action="/doctors"
      className="card space-y-5 p-5 lg:sticky lg:top-24"
    >
      <div>
        <label htmlFor="f-search" className="mb-1.5 block font-semibold">
          Search
        </label>
        <div className="relative">
          <Search
            size={18}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            id="f-search"
            name="search"
            defaultValue={params.search}
            placeholder="Name, specialty or city"
            className="field pl-10"
          />
        </div>
      </div>

      <fieldset>
        <legend className="mb-2 font-semibold">Department</legend>
        <div className="flex flex-wrap gap-2">
          <label>
            <input
              type="radio"
              name="department"
              value=""
              defaultChecked={!params.department}
              className="peer sr-only"
            />
            <span
              className={`${chipBase} bg-line text-ink peer-checked:ring-brand`}
            >
              All
            </span>
          </label>
          {departments.map((d) => (
            <label key={d.name}>
              <input
                type="radio"
                name="department"
                value={d.name}
                defaultChecked={params.department === d.name}
                className="peer sr-only"
              />
              <span
                className={`${chipBase} peer-checked:ring-current ${d.chip}`}
              >
                {d.name}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="f-location" className="mb-1.5 block font-semibold">
          City
        </label>
        <select
          id="f-location"
          name="location"
          defaultValue={params.location ?? ""}
          className="field"
        >
          <option value="">All cities</option>
          {locations.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </div>

      <fieldset>
        <legend className="mb-1.5 font-semibold">Fee range (৳)</legend>
        <div className="flex gap-2">
          <input
            name="minFee"
            type="number"
            min="0"
            placeholder="Min"
            aria-label="Minimum fee"
            defaultValue={params.minFee}
            className="field"
          />
          <input
            name="maxFee"
            type="number"
            min="0"
            placeholder="Max"
            aria-label="Maximum fee"
            defaultValue={params.maxFee}
            className="field"
          />
        </div>
      </fieldset>

      <div>
        <label htmlFor="f-sort" className="mb-1.5 block font-semibold">
          Sort by
        </label>
        <select
          id="f-sort"
          name="sort"
          defaultValue={params.sort ?? "rating"}
          className="field"
        >
          <option value="rating">Top rated</option>
          <option value="feeLow">Fee: low to high</option>
          <option value="feeHigh">Fee: high to low</option>
        </select>
      </div>

      <div className="flex gap-2">
        <button className="btn btn-primary flex-1">Apply filters</button>
        <Link href="/doctors" className="btn btn-outline">
          Reset
        </Link>
      </div>
    </form>
  );
}

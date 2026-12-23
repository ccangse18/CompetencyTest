-- 기존 프로필과 RLS를 유지한다. 기존 값은 삭제하지 않는다.
begin;
alter table public.profiles
  add column if not exists household_size smallint,
  add column if not exists children_count smallint,
  add column if not exists housing_type text,
  add column if not exists household_income_band text,
  add column if not exists asset_band text,
  add column if not exists receiving_supports text[];
-- 반복 실행해도 같은 제약으로 유지한다. 잘못된 기존 값이 있다면 검증에서 중단된다.
alter table public.profiles drop constraint if exists profiles_household_size_check;
alter table public.profiles add constraint profiles_household_size_check check (household_size between 1 and 20);
alter table public.profiles drop constraint if exists profiles_children_count_check;
alter table public.profiles add constraint profiles_children_count_check check (children_count between 0 and 19);
alter table public.profiles drop constraint if exists profiles_children_household_check;
alter table public.profiles add constraint profiles_children_household_check check (children_count < household_size);
alter table public.profiles drop constraint if exists profiles_housing_type_check;
alter table public.profiles add constraint profiles_housing_type_check check (housing_type in ('자가','전세','월세','공공임대','기타'));
alter table public.profiles drop constraint if exists profiles_household_income_band_check;
alter table public.profiles add constraint profiles_household_income_band_check check (household_income_band in ('under_100','100_200','200_300','300_500','over_500'));
alter table public.profiles drop constraint if exists profiles_asset_band_check;
alter table public.profiles add constraint profiles_asset_band_check check (asset_band in ('under_5000','5000_10000','10000_30000','over_30000'));
alter table public.profiles drop constraint if exists profiles_receiving_supports_check;
alter table public.profiles add constraint profiles_receiving_supports_check check (cardinality(receiving_supports) <= 20);
commit;

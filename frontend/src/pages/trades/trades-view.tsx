import React, { ReactElement, useEffect } from 'react';
import Head from 'next/head'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import dayjs from "dayjs";
import {useAppDispatch, useAppSelector} from "../../stores/hooks";
import {useRouter} from "next/router";
import { fetch } from '../../stores/trades/tradesSlice'
import dataFormatter from '../../helpers/dataFormatter';
import LayoutAuthenticated from "../../layouts/Authenticated";
import {getPageTitle} from "../../config";
import SectionTitleLineWithButton from "../../components/SectionTitleLineWithButton";
import SectionMain from "../../components/SectionMain";
import CardBox from "../../components/CardBox";
import BaseButton from "../../components/BaseButton";
import BaseDivider from "../../components/BaseDivider";
import {mdiChartTimelineVariant} from "@mdi/js";
import {SwitchField} from "../../components/SwitchField";
import FormField from "../../components/FormField";

const TradesView = () => {
    const router = useRouter()
    const dispatch = useAppDispatch()
    const { trades } = useAppSelector((state) => state.trades)

    const { id } = router.query;

    function removeLastCharacter(str) {
      console.log(str,`str`)
      return str.slice(0, -1);
    }

    useEffect(() => {
        dispatch(fetch({ id }));
    }, [dispatch, id]);

    return (
      <>
          <Head>
              <title>{getPageTitle('View trades')}</title>
          </Head>
          <SectionMain>
            <SectionTitleLineWithButton icon={mdiChartTimelineVariant} title={removeLastCharacter('View trades')} main>
                <BaseButton
                  color='info'
                  label='Edit'
                  href={`/trades/trades-edit/?id=${id}`}
                />
            </SectionTitleLineWithButton>
            <CardBox>

                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>User</p>

                        <p>{trades?.user?.firstName ?? 'No data'}</p>

                </div>

                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>Organization</p>

                </div>

                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>Instrument</p>
                    <p>{trades?.instrument}</p>
                </div>

                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>Buy/Sell</p>
                    <p>{trades?.buy_sell ?? 'No data'}</p>
                </div>

                <div className={'mb-4'}>
                  <p className={'block font-bold mb-2'}>EntryPrice</p>
                  <p>{trades?.entry_price || 'No data'}</p>
                </div>

                <div className={'mb-4'}>
                  <p className={'block font-bold mb-2'}>ExitPrice</p>
                  <p>{trades?.exit_price || 'No data'}</p>
                </div>

                <div className={'mb-4'}>
                  <p className={'block font-bold mb-2'}>Size</p>
                  <p>{trades?.size || 'No data'}</p>
                </div>

                <FormField label='TimestampIn'>
                    {trades.timestamp_in ? <DatePicker
                      dateFormat="yyyy-MM-dd hh:mm"
                      showTimeSelect
                      selected={trades.timestamp_in ?
                        new Date(
                          dayjs(trades.timestamp_in).format('YYYY-MM-DD hh:mm'),
                        ) : null
                      }
                      disabled
                    /> : <p>No TimestampIn</p>}
                </FormField>

                <FormField label='TimestampOut'>
                    {trades.timestamp_out ? <DatePicker
                      dateFormat="yyyy-MM-dd hh:mm"
                      showTimeSelect
                      selected={trades.timestamp_out ?
                        new Date(
                          dayjs(trades.timestamp_out).format('YYYY-MM-DD hh:mm'),
                        ) : null
                      }
                      disabled
                    /> : <p>No TimestampOut</p>}
                </FormField>

                <div className={'mb-4'}>
                  <p className={'block font-bold mb-2'}>PnL</p>
                  <p>{trades?.pnl || 'No data'}</p>
                </div>

                <FormField label='Multi Text' hasTextareaHeight>
                  <textarea className={'w-full'} disabled value={trades?.notes} />
                </FormField>

                <div className={'mb-4'}>
                    <p className={'block font-bold mb-2'}>OrderFlowSnapshot</p>
                    <p>{trades?.order_flow_snapshot}</p>
                </div>

                <BaseDivider />

                <BaseButton
                    color='info'
                    label='Back'
                    onClick={() => router.push('/trades/trades-list')}
                />
              </CardBox>
          </SectionMain>
      </>
    );
};

TradesView.getLayout = function getLayout(page: ReactElement) {
    return (
      <LayoutAuthenticated>
          {page}
      </LayoutAuthenticated>
    )
}

export default TradesView;

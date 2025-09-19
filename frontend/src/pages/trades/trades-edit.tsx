import { mdiChartTimelineVariant, mdiUpload } from '@mdi/js'
import Head from 'next/head'
import React, { ReactElement, useEffect, useState } from 'react'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import dayjs from "dayjs";

import CardBox from '../../components/CardBox'
import LayoutAuthenticated from '../../layouts/Authenticated'
import SectionMain from '../../components/SectionMain'
import SectionTitleLineWithButton from '../../components/SectionTitleLineWithButton'
import { getPageTitle } from '../../config'

import { Field, Form, Formik } from 'formik'
import FormField from '../../components/FormField'
import BaseDivider from '../../components/BaseDivider'
import BaseButtons from '../../components/BaseButtons'
import BaseButton from '../../components/BaseButton'
import FormCheckRadio from '../../components/FormCheckRadio'
import FormCheckRadioGroup from '../../components/FormCheckRadioGroup'
import { SelectField } from "../../components/SelectField";
import { SelectFieldMany } from "../../components/SelectFieldMany";
import { SwitchField } from '../../components/SwitchField'
import {RichTextField} from "../../components/RichTextField";

import { update, fetch } from '../../stores/trades/tradesSlice'
import { useAppDispatch, useAppSelector } from '../../stores/hooks'
import { useRouter } from 'next/router'
import dataFormatter from '../../helpers/dataFormatter';

const EditTradesPage = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const initVals = {

    user: null,

    organization: null,

    'instrument': '',

    buy_sell: '',

    'entry_price': '',

    'exit_price': '',

    size: '',

    timestamp_in: new Date(),

    timestamp_out: new Date(),

    'pnl': '',

    notes: '',

    'order_flow_snapshot': '',

  }
  const [initialValues, setInitialValues] = useState(initVals)

  const { trades } = useAppSelector((state) => state.trades)

  const { id } = router.query

  useEffect(() => {
    dispatch(fetch({ id: id }))
  }, [id])

  useEffect(() => {
    if (typeof trades === 'object') {
      setInitialValues(trades)
    }
  }, [trades])

  useEffect(() => {
      if (typeof trades === 'object') {
          const newInitialVal = {...initVals};
          Object.keys(initVals).forEach(el => newInitialVal[el] = (trades)[el])
          setInitialValues(newInitialVal);
      }
  }, [trades])

  const handleSubmit = async (data) => {
    await dispatch(update({ id: id, data }))
    await router.push('/trades/trades-list')
  }

  return (
    <>
      <Head>
        <title>{getPageTitle('Edit trades')}</title>
      </Head>
      <SectionMain>
        <SectionTitleLineWithButton icon={mdiChartTimelineVariant} title={'Edit trades'} main>
        {''}
        </SectionTitleLineWithButton>
        <CardBox>
          <Formik
            enableReinitialize
            initialValues={initialValues}
            onSubmit={(values) => handleSubmit(values)}
          >
            <Form>

  <FormField label='User' labelFor='user'>
        <Field
            name='user'
            id='user'
            component={SelectField}
            options={initialValues.user}
            itemRef={'users'}

            showField={'firstName'}

        ></Field>
    </FormField>

  <FormField label='Organization' labelFor='organization'>
        <Field
            name='organization'
            id='organization'
            component={SelectField}
            options={initialValues.organization}
            itemRef={'organizations'}

        ></Field>
    </FormField>

    <FormField
        label="Instrument"
    >
        <Field
            name="instrument"
            placeholder="Instrument"
        />
    </FormField>

    <FormField label="Buy/Sell" labelFor="buy_sell">
        <Field name="buy_sell" id="buy_sell" component="select">

            <option value="Buy">Buy</option>

            <option value="Sell">Sell</option>

        </Field>
    </FormField>

    <FormField
        label="EntryPrice"
    >
        <Field
            type="number"
            name="entry_price"
            placeholder="EntryPrice"
        />
    </FormField>

    <FormField
        label="ExitPrice"
    >
        <Field
            type="number"
            name="exit_price"
            placeholder="ExitPrice"
        />
    </FormField>

    <FormField
        label="Size"
    >
        <Field
            type="number"
            name="size"
            placeholder="Size"
        />
    </FormField>

      <FormField
          label="TimestampIn"
      >
          <DatePicker
              dateFormat="yyyy-MM-dd hh:mm"
              showTimeSelect
              selected={initialValues.timestamp_in ?
                  new Date(
                      dayjs(initialValues.timestamp_in).format('YYYY-MM-DD hh:mm'),
                  ) : null
              }
              onChange={(date) => setInitialValues({...initialValues, 'timestamp_in': date})}
          />
      </FormField>

      <FormField
          label="TimestampOut"
      >
          <DatePicker
              dateFormat="yyyy-MM-dd hh:mm"
              showTimeSelect
              selected={initialValues.timestamp_out ?
                  new Date(
                      dayjs(initialValues.timestamp_out).format('YYYY-MM-DD hh:mm'),
                  ) : null
              }
              onChange={(date) => setInitialValues({...initialValues, 'timestamp_out': date})}
          />
      </FormField>

    <FormField
        label="PnL"
    >
        <Field
            type="number"
            name="pnl"
            placeholder="PnL"
        />
    </FormField>

    <FormField label="Notes" hasTextareaHeight>
        <Field name="notes" as="textarea" placeholder="Notes" />
    </FormField>

    <FormField
        label="OrderFlowSnapshot"
    >
        <Field
            name="order_flow_snapshot"
            placeholder="OrderFlowSnapshot"
        />
    </FormField>

              <BaseDivider />
              <BaseButtons>
                <BaseButton type="submit" color="info" label="Submit" />
                <BaseButton type="reset" color="info" outline label="Reset" />
                <BaseButton type='reset' color='danger' outline label='Cancel' onClick={() => router.push('/trades/trades-list')}/>
              </BaseButtons>
            </Form>
          </Formik>
        </CardBox>
      </SectionMain>
    </>
  )
}

EditTradesPage.getLayout = function getLayout(page: ReactElement) {
  return (
      <LayoutAuthenticated>
          {page}
      </LayoutAuthenticated>
  )
}

export default EditTradesPage
